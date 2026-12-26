// Ordinary depth keeps early-Z and hidden-surface removal alive on tile GPUs; a
// logarithmic buffer writes depth in every fragment and shades all overdraw.
// Post passes still think in log distance, so thresholds are distance ratios.
float reach(sampler2D m,vec2 at){
  float w=544./(3400.-texture2D(m,at).x*3399.84);
  return log2(1.+w)*.0852313;
}
