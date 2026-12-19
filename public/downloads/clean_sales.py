"""LearnWithJay starter: clean and summarise the sample sales dataset.
Run:  pip install pandas   then   python clean_sales.py
"""
import pandas as pd

df = pd.read_csv("sales_sample.csv", parse_dates=["order_date"])
df["revenue"] = df["quantity"] * df["unit_price"]
df["month"] = df["order_date"].dt.to_period("M")

print(df.groupby("region")["revenue"].sum().sort_values(ascending=False))
print(df.groupby("month")["revenue"].sum())
# TODO (exercise): find the top 3 customers by revenue and the best-selling category per region.
