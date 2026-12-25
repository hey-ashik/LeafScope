import type { Severity } from "@/components/types";

export interface SampleLeaf {
  id: string;
  label: string;
  crop: "Bell Pepper" | "Potato" | "Tomato";
  short: string;
  filename: string;
  url: string;
  severity: Severity;
}

export const SAMPLE_LEAVES: SampleLeaf[] = [
  {
    id: "pepper-bs",
    label: "Pepper__bell___Bacterial_spot",
    crop: "Bell Pepper",
    short: "Pepper Bacterial Spot",
    filename: "Pepper__bell___Bacterial_spot.jpg",
    url: "/samples/Pepper__bell___Bacterial_spot.jpg",
    severity: "high",
  },
  {
    id: "pepper-healthy",
    label: "Pepper__bell___healthy",
    crop: "Bell Pepper",
    short: "Healthy Pepper",
    filename: "Pepper__bell___healthy.jpg",
    url: "/samples/Pepper__bell___healthy.jpg",
    severity: "none",
  },
  {
    id: "potato-eb",
    label: "Potato___Early_blight",
    crop: "Potato",
    short: "Potato Early Blight",
    filename: "Potato___Early_blight.jpg",
    url: "/samples/Potato___Early_blight.jpg",
    severity: "medium",
  },
  {
    id: "potato-lb",
    label: "Potato___Late_blight",
    crop: "Potato",
    short: "Potato Late Blight",
    filename: "Potato___Late_blight.jpg",
    url: "/samples/Potato___Late_blight.jpg",
    severity: "critical",
  },
  {
    id: "potato-healthy",
    label: "Potato___healthy",
    crop: "Potato",
    short: "Healthy Potato",
    filename: "Potato___healthy.jpg",
    url: "/samples/Potato___healthy.jpg",
    severity: "none",
  },
  {
    id: "tomato-bs",
    label: "Tomato_Bacterial_spot",
    crop: "Tomato",
    short: "Tomato Bacterial Spot",
    filename: "Tomato_Bacterial_spot.jpg",
    url: "/samples/Tomato_Bacterial_spot.jpg",
    severity: "high",
  },
  {
    id: "tomato-eb",
    label: "Tomato_Early_blight",
    crop: "Tomato",
    short: "Tomato Early Blight",
    filename: "Tomato_Early_blight.jpg",
    url: "/samples/Tomato_Early_blight.jpg",
    severity: "medium",
  },
  {
    id: "tomato-lb",
    label: "Tomato_Late_blight",
    crop: "Tomato",
    short: "Tomato Late Blight",
    filename: "Tomato_Late_blight.jpg",
    url: "/samples/Tomato_Late_blight.jpg",
    severity: "critical",
  },
  {
    id: "tomato-lm",
    label: "Tomato_Leaf_Mold",
    crop: "Tomato",
    short: "Tomato Leaf Mold",
    filename: "Tomato_Leaf_Mold.jpg",
    url: "/samples/Tomato_Leaf_Mold.jpg",
    severity: "medium",
  },
  {
    id: "tomato-sls",
    label: "Tomato_Septoria_leaf_spot",
    crop: "Tomato",
    short: "Septoria Leaf Spot",
    filename: "Tomato_Septoria_leaf_spot.jpg",
    url: "/samples/Tomato_Septoria_leaf_spot.jpg",
    severity: "high",
  },
  {
    id: "tomato-sm",
    label: "Tomato_Spider_mites_Two_spotted_spider_mite",
    crop: "Tomato",
    short: "Spider Mites",
    filename: "Tomato_Spider_mites_Two_spotted_spider_mite.jpg",
    url: "/samples/Tomato_Spider_mites_Two_spotted_spider_mite.jpg",
    severity: "medium",
  },
  {
    id: "tomato-ts",
    label: "Tomato__Target_Spot",
    crop: "Tomato",
    short: "Tomato Target Spot",
    filename: "Tomato__Target_Spot.jpg",
    url: "/samples/Tomato__Target_Spot.jpg",
    severity: "medium",
  },
  {
    id: "tomato-tylcv",
    label: "Tomato__Tomato_YellowLeaf__Curl_Virus",
    crop: "Tomato",
    short: "Tomato TYLCV",
    filename: "Tomato__Tomato_YellowLeaf__Curl_Virus.jpg",
    url: "/samples/Tomato__Tomato_YellowLeaf__Curl_Virus.jpg",
    severity: "critical",
  },
  {
    id: "tomato-tomv",
    label: "Tomato__Tomato_mosaic_virus",
    crop: "Tomato",
    short: "Tomato Mosaic Virus",
    filename: "Tomato__Tomato_mosaic_virus.jpg",
    url: "/samples/Tomato__Tomato_mosaic_virus.jpg",
    severity: "high",
  },
  {
    id: "tomato-healthy",
    label: "Tomato_healthy",
    crop: "Tomato",
    short: "Healthy Tomato",
    filename: "Tomato_healthy.jpg",
    url: "/samples/Tomato_healthy.jpg",
    severity: "none",
  },
];
