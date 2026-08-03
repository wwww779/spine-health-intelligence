import argparse
import gzip
import json
from collections import defaultdict
from pathlib import Path

import pandas as pd


def parse_args():
    parser = argparse.ArgumentParser(
        description="Convert a gene-level count matrix to TPM using merged exon lengths from a GTF file."
    )
    parser.add_argument("--counts", required=True, help="Input count matrix in xlsx/csv/tsv format.")
    parser.add_argument("--gtf", required=True, help="Reference GTF/GTF.GZ file.")
    parser.add_argument("--output-prefix", required=True, help="Output file prefix.")
    return parser.parse_args()


def open_text(path: Path):
    if path.suffix == ".gz":
        return gzip.open(path, "rt", encoding="utf-8")
    return path.open("r", encoding="utf-8")


def parse_gtf_attributes(attr_text: str):
    attrs = {}
    for part in attr_text.strip().split(";"):
        part = part.strip()
        if not part or " " not in part:
            continue
        key, value = part.split(" ", 1)
        attrs[key] = value.strip().strip('"')
    return attrs


def merge_intervals(intervals):
    if not intervals:
        return 0
    intervals = sorted(intervals)
    merged_length = 0
    cur_start, cur_end = intervals[0]
    for start, end in intervals[1:]:
        if start <= cur_end + 1:
            cur_end = max(cur_end, end)
        else:
            merged_length += cur_end - cur_start + 1
            cur_start, cur_end = start, end
    merged_length += cur_end - cur_start + 1
    return merged_length


def build_gene_lengths(gtf_path: Path):
    gene_intervals = defaultdict(lambda: defaultdict(list))
    gene_ids_by_name = defaultdict(set)

    with open_text(gtf_path) as handle:
        for line in handle:
            if not line or line.startswith("#"):
                continue
            fields = line.rstrip("\n").split("\t")
            if len(fields) != 9:
                continue
            chrom, _source, feature, start, end, _score, strand, _frame, attrs = fields
            if feature != "exon":
                continue

            parsed = parse_gtf_attributes(attrs)
            gene_name = parsed.get("gene_name")
            gene_id = parsed.get("gene_id")
            if not gene_name or not gene_id:
                continue

            key = (chrom, strand)
            gene_intervals[gene_name][key].append((int(start), int(end)))
            gene_ids_by_name[gene_name].add(gene_id)

    records = []
    for gene_name, by_chrom in gene_intervals.items():
        merged_bp = sum(merge_intervals(intervals) for intervals in by_chrom.values())
        records.append(
            {
                "Gene_Symbol": gene_name,
                "gene_length_bp": merged_bp,
                "annotation_gene_ids": len(gene_ids_by_name[gene_name]),
            }
        )

    lengths = pd.DataFrame(records)
    return lengths.sort_values("Gene_Symbol").reset_index(drop=True)


def read_counts(path: Path):
    suffix = path.suffix.lower()
    if suffix == ".xlsx":
        return pd.read_excel(path)
    if suffix == ".csv":
        return pd.read_csv(path)
    if suffix in {".tsv", ".txt"}:
        return pd.read_csv(path, sep="\t")
    raise ValueError(f"Unsupported input format: {path}")


def compute_tpm(df, count_cols):
    lengths_kb = df["gene_length_bp"].astype(float) / 1000.0
    counts = df[count_cols].astype(float)
    rpk = counts.div(lengths_kb, axis=0)
    scaling = rpk.sum(axis=0)
    tpm = rpk.div(scaling, axis=1) * 1_000_000.0
    return tpm, scaling


def main():
    args = parse_args()
    counts_path = Path(args.counts)
    gtf_path = Path(args.gtf)
    output_prefix = Path(args.output_prefix)
    output_prefix.parent.mkdir(parents=True, exist_ok=True)

    counts_df = read_counts(counts_path)
    if "Gene_Symbol" not in counts_df.columns:
        raise ValueError("Input count matrix must contain a 'Gene_Symbol' column.")

    length_df = build_gene_lengths(gtf_path)
    merged = counts_df.merge(length_df, on="Gene_Symbol", how="left")

    count_cols = [col for col in counts_df.columns if col != "Gene_Symbol"]
    matched = merged["gene_length_bp"].notna()
    matched_df = merged.loc[matched].copy()
    unmatched_df = merged.loc[~matched, ["Gene_Symbol"]].copy()

    if matched_df.empty:
        raise ValueError("No gene symbols matched the annotation; TPM cannot be computed.")

    matched_tpm, scaling = compute_tpm(matched_df, count_cols)
    tpm_numeric = pd.DataFrame(pd.NA, index=merged.index, columns=count_cols)
    tpm_numeric.loc[matched, :] = matched_tpm.values
    tpm_df = pd.concat([merged[["Gene_Symbol", "gene_length_bp"]].copy(), tpm_numeric], axis=1)

    tpm_xlsx = output_prefix.with_name(output_prefix.name + "_TPM.xlsx")
    tpm_tsv = output_prefix.with_name(output_prefix.name + "_TPM.tsv.gz")
    lengths_csv = output_prefix.with_name(output_prefix.name + "_gene_lengths.csv")
    unmatched_csv = output_prefix.with_name(output_prefix.name + "_unmatched_symbols.csv")
    summary_json = output_prefix.with_name(output_prefix.name + "_summary.json")

    tpm_df.to_excel(tpm_xlsx, index=False)
    tpm_df.to_csv(tpm_tsv, sep="\t", index=False, compression="gzip")
    matched_df[["Gene_Symbol", "gene_length_bp", "annotation_gene_ids"]].to_csv(lengths_csv, index=False)
    unmatched_df.to_csv(unmatched_csv, index=False)

    summary = {
        "input_rows": int(len(counts_df)),
        "input_samples": int(len(counts_df.columns) - 1),
        "matched_genes": int(matched.sum()),
        "unmatched_genes": int((~matched).sum()),
        "match_rate": round(float(matched.mean()), 6),
        "tpm_column_sum_min": float((tpm_df.iloc[:, 2:].sum(axis=0)).min()),
        "tpm_column_sum_max": float((tpm_df.iloc[:, 2:].sum(axis=0)).max()),
        "rpk_scaling_min": float(scaling.min()),
        "rpk_scaling_max": float(scaling.max()),
        "gtf": str(gtf_path),
        "counts": str(counts_path),
    }
    summary_json.write_text(json.dumps(summary, indent=2), encoding="utf-8")

    print(json.dumps(summary, indent=2))
    print(f"TPM_XLSX={tpm_xlsx}")
    print(f"TPM_TSV={tpm_tsv}")
    print(f"LENGTHS_CSV={lengths_csv}")
    print(f"UNMATCHED_CSV={unmatched_csv}")
    print(f"SUMMARY_JSON={summary_json}")


if __name__ == "__main__":
    main()
