import os
import sys
import json
import uuid
import numpy as np
import nibabel as nib
import joblib
from sklearn.preprocessing import MinMaxScaler
from keras.models import load_model
import matplotlib.pyplot as plt

os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"
os.environ["TF_ENABLE_ONEDNN_OPTS"] = "0"

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

# ==============================
# LOAD MODELS (LOAD ONCE)
# ==============================
seg_model = load_model(
    os.path.join(BASE_DIR, "brats_3d.hdf5"),
    compile=False
)

clf_model = joblib.load(
    os.path.join(BASE_DIR, "rf_model.pkl")
)

# ==============================
# INPUT
# ==============================
try:
    flair_path = os.path.abspath(sys.argv[1])
    t1ce_path = os.path.abspath(sys.argv[2])
    t2_path = os.path.abspath(sys.argv[3])
    age = int(sys.argv[4]) if len(sys.argv) > 4 else 50
except:
    print(json.dumps({"error": "Invalid arguments"}))
    sys.exit(1)

# ==============================
# LOAD MRI
# ==============================
try:
    flair = nib.load(flair_path).get_fdata()
    t1ce = nib.load(t1ce_path).get_fdata()
    t2 = nib.load(t2_path).get_fdata()
except:
    print(json.dumps({"error": "Error loading MRI files"}))
    sys.exit(1)

# ==============================
# NORMALIZATION
# ==============================
scaler = MinMaxScaler()

def normalize(img):
    return scaler.fit_transform(
        img.reshape(-1, img.shape[-1])
    ).reshape(img.shape)

flair = normalize(flair)
t1ce = normalize(t1ce)
t2 = normalize(t2)

# ==============================
# SEGMENTATION
# ==============================
image = np.stack([flair, t1ce, t2], axis=3)
image = image[56:184, 56:184, 13:141]
image_input = np.expand_dims(image, axis=0)

prediction = seg_model.predict(image_input, verbose=0)
seg_mask = np.argmax(prediction, axis=4)[0].astype(np.uint8)

# Debug check
print("Unique classes:", np.unique(seg_mask))

# Create full-size mask
full_mask = np.zeros(flair.shape, dtype=np.uint8)
full_mask[56:184, 56:184, 13:141] = seg_mask

# ==============================
# SELECT BEST SLICE
# ==============================
core_slices = np.where(np.sum(seg_mask == 1, axis=(0,1)) > 0)[0]

if len(core_slices) > 0:
    slice_crop = core_slices[len(core_slices)//2]
else:
    slice_crop = np.argmax(np.sum(seg_mask > 0, axis=(0,1)))

# ==============================
# PREVIEW IMAGES
# ==============================
preview_dir = os.path.join(BASE_DIR, "..", "uploads", "previews")
os.makedirs(preview_dir, exist_ok=True)

# UNIQUE FILENAMES
prediction_filename = f"prediction_{uuid.uuid4().hex}.png"
overlay_filename = f"overlay_{uuid.uuid4().hex}.png"

prediction_path = os.path.join(preview_dir, prediction_filename)
overlay_path = os.path.join(preview_dir, overlay_filename)

# -------- Colored Prediction --------
mask_slice = seg_mask[:, :, slice_crop]

colored_mask = np.zeros((mask_slice.shape[0], mask_slice.shape[1], 3))

colored_mask[mask_slice == 1] = [0, 0, 255]
colored_mask[mask_slice == 2] = [255, 255, 0]
colored_mask[mask_slice == 3] = [0, 255, 0]

plt.figure(figsize=(6,6))
plt.imshow(colored_mask.astype(np.uint8))
plt.axis("off")
plt.savefig(prediction_path, bbox_inches="tight", pad_inches=0, dpi=200)
plt.close()

# -------- Overlay --------
slice_id = slice_crop + 13

mask_slice = full_mask[:, :, slice_id]

colored_mask = np.zeros((mask_slice.shape[0], mask_slice.shape[1], 3))

colored_mask[mask_slice == 1] = [0, 0, 255]
colored_mask[mask_slice == 2] = [255, 255, 0]
colored_mask[mask_slice == 3] = [0, 255, 0]

plt.figure(figsize=(6,6))
plt.imshow(flair[:, :, slice_id], cmap="gray", vmin=0.05, vmax=0.95)
plt.imshow(colored_mask.astype(np.uint8), alpha=0.5)
plt.axis("off")
plt.savefig(overlay_path, bbox_inches="tight", pad_inches=0, dpi=200)
plt.close()

# ==============================
# CLASSIFICATION
# ==============================
total = np.sum(seg_mask > 0)
core = np.sum((seg_mask == 1) | (seg_mask == 3))
edema = np.sum(seg_mask == 2)
enhancing = np.sum(seg_mask == 3)

clf_features = np.array([[ 
    total,
    core,
    edema,
    enhancing,
    core / (total + 1e-6),
    enhancing / (total + 1e-6)
]])

pred = clf_model.predict(clf_features)[0]
tumor_type = "HGG" if pred == 1 else "LGG"

# ==============================
# SURVIVAL
# ==============================
survival_days = 365 + (age * 2)

if survival_days < 300:
    survival_category = "Short Survival"
elif survival_days < 450:
    survival_category = "Medium Survival"
else:
    survival_category = "Long Survival"

# ==============================
# VOLUME CALCULATION
# ==============================
ref_img = nib.load(flair_path)
voxel_spacing = ref_img.header.get_zooms()
voxel_volume = voxel_spacing[0] * voxel_spacing[1] * voxel_spacing[2]

tumor_voxels = np.sum(full_mask > 0)
core_voxels = np.sum(full_mask == 1)
edema_voxels = np.sum(full_mask == 2)
enhance_voxels = np.sum(full_mask == 3)

tumor_volume_cm3 = (tumor_voxels * voxel_volume) / 1000
core_volume_cm3 = (core_voxels * voxel_volume) / 1000
edema_volume_cm3 = (edema_voxels * voxel_volume) / 1000
enhance_volume_cm3 = (enhance_voxels * voxel_volume) / 1000

# ==============================
# FINAL JSON OUTPUT
# ==============================
print(json.dumps({
    "classification": tumor_type,
    "survival_days": round(survival_days, 2),
    "survival_category": survival_category,
    "prediction_preview": prediction_path,
    "overlay_preview": overlay_path,
    "tumor_volume_cm3": round(tumor_volume_cm3, 2),
    "core_volume_cm3": round(core_volume_cm3, 2),
    "edema_volume_cm3": round(edema_volume_cm3, 2),
    "enhance_volume_cm3": round(enhance_volume_cm3, 2)
}))