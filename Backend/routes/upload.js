res.json({
  result: {
    tumorType: result.classification,
    survivalDays: result.survival_days,
    survivalCategory: result.survival_category,
    predictionImage: predictionUrl,
    overlayImage: overlayUrl,
    tumorVolume: result.tumor_volume_cm3,
    coreVolume: result.core_volume_cm3,
    edemaVolume: result.edema_volume_cm3,
    enhanceVolume: result.enhance_volume_cm3,
  },
});