// Dense linear solve for the small systems a breadboard makes (a few dozen unknowns at most).

/** Solves A·x = b by Gaussian elimination with partial pivoting. A and b are overwritten.
 *  Returns null when A is singular (for example two ideal batteries in parallel). */
export function solveLinear(A: Float64Array[], b: Float64Array): Float64Array | null {
  const n = b.length;
  for (let col = 0; col < n; col++) {
    let pivot = col, best = Math.abs(A[col][col]);
    for (let r = col + 1; r < n; r++) {
      const v = Math.abs(A[r][col]);
      if (v > best) { best = v; pivot = r; }
    }
    if (!(best > 1e-30)) return null;
    if (pivot !== col) {
      [A[col], A[pivot]] = [A[pivot], A[col]];
      [b[col], b[pivot]] = [b[pivot], b[col]];
    }
    const row = A[col], d = row[col];
    for (let r = col + 1; r < n; r++) {
      const f = A[r][col] / d;
      if (f === 0) continue;
      const target = A[r];
      for (let k = col; k < n; k++) target[k] -= f * row[k];
      b[r] -= f * b[col];
    }
  }
  const x = new Float64Array(n);
  for (let r = n - 1; r >= 0; r--) {
    let s = b[r];
    const row = A[r];
    for (let k = r + 1; k < n; k++) s -= row[k] * x[k];
    x[r] = s / row[r];
  }
  for (let i = 0; i < n; i++) if (!Number.isFinite(x[i])) return null;
  return x;
}
