import model from "@/data/wineModel.json";

/** Logistic regression exactly as trained: scale each input, weight it, then softmax. */
export function predict(values: number[]) {
  const z = model.coef.map((w, k) => w.reduce((sum, c, i) => sum + c * ((values[i] - model.mean[i]) / model.scale[i]), model.intercept[k]));
  const top = Math.max(...z);
  const e = z.map((v) => Math.exp(v - top));
  const total = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / total);
}
