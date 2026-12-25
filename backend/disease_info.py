"""
Agronomic metadata for the 15 classes in the Kaggle emmarex/plantdisease dataset
(PlantVillage subset: Bell Pepper, Potato, and Tomato).
Includes a safe parser fallback for any additional PlantVillage classes.
"""

from __future__ import annotations


DISEASE_INFO: dict[str, dict] = {
    "Pepper__bell___Bacterial_spot": {
        "crop": "Bell Pepper",
        "disease": "Bacterial Spot",
        "short_name": "Pepper Bacterial Spot",
        "severity": "high",
        "severity_label": "High Risk",
        "severity_level": 2,
        "pathogen": "Xanthomonas campestris pv. vesicatoria (bacterium)",
        "summary": (
            "Bacterial spot causes small, water-soaked lesions on pepper leaves that "
            "turn dark brown or black with yellow halos, leading to premature leaf drop."
        ),
        "symptoms": [
            "Small, dark, water-soaked spots expanding into necrotic brown lesions",
            "Yellow halo ringing older spots on the leaf surface",
            "Yellowing and early abscission of heavily infected leaves",
        ],
        "actions": [
            "Remove and destroy severely infected leaves and crop debris",
            "Apply copper-based bactericides early in humid weather conditions",
            "Avoid overhead irrigation to reduce leaf wetness and splash spread",
        ],
        "prevention": [
            "Use certified, pathogen-free seeds or resistant pepper varieties",
            "Rotate peppers with non-solanaceous crops for at least 2–3 years",
            "Disinfect pruning tools and avoid working in wet foliage",
        ],
    },
    "Pepper__bell___healthy": {
        "crop": "Bell Pepper",
        "disease": "Healthy",
        "short_name": "Healthy Pepper",
        "severity": "none",
        "severity_label": "No Disease Detected",
        "severity_level": 0,
        "pathogen": "None (healthy Capsicum annuum foliage)",
        "summary": (
            "The bell pepper leaf appears healthy with uniform green color, smooth "
            "margins, and no visible bacterial, fungal, or viral lesions."
        ),
        "symptoms": [
            "Rich, uniform green leaf blade without spots or stippling",
            "Firm texture and smooth, intact leaf edges",
            "No curling, mottling, or yellowing halos",
        ],
        "actions": [
            "Maintain consistent soil moisture and balanced fertilization",
            "Scout leaves weekly for early signs of spots or pests",
            "Ensure adequate airflow between plants",
        ],
        "prevention": [
            "Keep garden beds free of weeds that harbor pathogens",
            "Water at the base of the plant rather than over the foliage",
            "Practice annual crop rotation",
        ],
    },
    "Potato___Early_blight": {
        "crop": "Potato",
        "disease": "Early Blight",
        "short_name": "Potato Early Blight",
        "severity": "medium",
        "severity_label": "Moderate Risk",
        "severity_level": 1,
        "pathogen": "Alternaria solani (fungus)",
        "summary": (
            "Early blight is a common fungal disease of potato that produces dark brown "
            "lesions with distinctive concentric target-like rings on older lower leaves."
        ),
        "symptoms": [
            "Circular to angular dark brown spots with concentric rings",
            "Yellowing of leaf tissue surrounding the lesions",
            "Starts on older, lower leaves and progresses upward",
        ],
        "actions": [
            "Prune and dispose of heavily spotted lower leaves",
            "Apply a protective fungicide (e.g., chlorothalonil or mancozeb) if spreading",
            "Avoid water stress and maintain adequate nitrogen nutrition",
        ],
        "prevention": [
            "Use certified disease-free seed tubers",
            "Rotate potatoes out of the same plot for 2–3 years",
            "Space plants properly for rapid foliage drying",
        ],
    },
    "Potato___Late_blight": {
        "crop": "Potato",
        "disease": "Late Blight",
        "short_name": "Potato Late Blight",
        "severity": "critical",
        "severity_label": "Critical Risk",
        "severity_level": 3,
        "pathogen": "Phytophthora infestans (oomycete)",
        "summary": (
            "Late blight is a destructive, fast-spreading oomycete disease favored by "
            "cool, wet conditions. It rapidly blights leaves, stems, and tubers."
        ),
        "symptoms": [
            "Large, irregular pale-green to dark water-soaked blotches",
            "White fuzzy growth on the underside of leaves in high humidity",
            "Rapid browning, collapse, and foul odor of infected foliage",
        ],
        "actions": [
            "Remove and bag infected foliage immediately to slow spore spread",
            "Apply recommended late-blight fungicides promptly per local guidance",
            "Monitor nearby potato and tomato plants closely for secondary spread",
        ],
        "prevention": [
            "Plant late-blight-resistant potato varieties",
            "Use certified seed tubers and destroy volunteer plants",
            "Avoid overhead watering late in the day",
        ],
    },
    "Potato___healthy": {
        "crop": "Potato",
        "disease": "Healthy",
        "short_name": "Healthy Potato",
        "severity": "none",
        "severity_label": "No Disease Detected",
        "severity_level": 0,
        "pathogen": "None (healthy Solanum tuberosum foliage)",
        "summary": (
            "The potato leaf shows healthy green coloration with no concentric blight "
            "rings, water-soaked lesions, or fungal discoloration."
        ),
        "symptoms": [
            "Even green leaf surface with healthy venation",
            "No necrotic margins or target-like spots",
            "Turgid, upright leaflet structure",
        ],
        "actions": [
            "Continue regular irrigation and balanced nutrient management",
            "Inspect lower canopy weekly, especially during cool damp weather",
            "Maintain weed-free ridges to encourage airflow",
        ],
        "prevention": [
            "Always plant certified seed tubers",
            "Follow a multi-year crop rotation schedule",
            "Clear crop residues completely after harvest",
        ],
    },
    "Tomato_Bacterial_spot": {
        "crop": "Tomato",
        "disease": "Bacterial Spot",
        "short_name": "Tomato Bacterial Spot",
        "severity": "high",
        "severity_label": "High Risk",
        "severity_level": 2,
        "pathogen": "Xanthomonas spp. (bacterium)",
        "summary": (
            "Bacterial spot forms small, greasy dark spots across tomato leaves that "
            "coalesce into scorched areas, reducing photosynthetic capacity and yield."
        ),
        "symptoms": [
            "Tiny, dark brown to black water-soaked spots on leaves",
            "Yellow halos around spots that may merge into blighted patches",
            "Leaves appear scorched, brittle, and drop prematurely",
        ],
        "actions": [
            "Remove infected leaves and avoid handling wet plants",
            "Use copper-based sprays combined with recommended protectants",
            "Switch to drip or base irrigation to stop splash transmission",
        ],
        "prevention": [
            "Start with hot-water-treated or certified disease-free seed",
            "Sanitize stakes, cages, and pruning shears between seasons",
            "Rotate tomatoes away from peppers and potatoes for 2–3 years",
        ],
    },
    "Tomato_Early_blight": {
        "crop": "Tomato",
        "disease": "Early Blight",
        "short_name": "Tomato Early Blight",
        "severity": "medium",
        "severity_label": "Moderate Risk",
        "severity_level": 1,
        "pathogen": "Alternaria solani (fungus)",
        "summary": (
            "Early blight causes dark brown spots with concentric rings on older tomato "
            "leaves, gradually yellowing the surrounding tissue from the bottom up."
        ),
        "symptoms": [
            "Brown-black circular lesions with concentric bull's-eye rings",
            "Surrounding leaf area turns bright yellow and withers",
            "Begins on lower mature leaves touching soil splash",
        ],
        "actions": [
            "Prune lower affected leaves to improve airflow",
            "Mulch soil around the base to block fungal splash",
            "Apply preventive fungicide if humid weather persists",
        ],
        "prevention": [
            "Stake or cage plants to keep foliage off the soil",
            "Water at the root zone in the morning",
            "Rotate crops and remove plant debris at season's end",
        ],
    },
    "Tomato_Late_blight": {
        "crop": "Tomato",
        "disease": "Late Blight",
        "short_name": "Tomato Late Blight",
        "severity": "critical",
        "severity_label": "Critical Risk",
        "severity_level": 3,
        "pathogen": "Phytophthora infestans (oomycete)",
        "summary": (
            "Late blight is an aggressive disease capable of destroying tomato foliage "
            "and fruit within days under cool, wet conditions."
        ),
        "symptoms": [
            "Large dark green to brown water-soaked blotches on leaves",
            "White downy mold ring underneath lesions during damp weather",
            "Rapid stem darkening and leaf collapse",
        ],
        "actions": [
            "Isolate and destroy infected plants/foliage — do not compost",
            "Apply approved late-blight protectant fungicides promptly",
            "Check nearby potato plants which share the same pathogen",
        ],
        "prevention": [
            "Choose resistant tomato cultivars when available",
            "Provide generous plant spacing for fast drying",
            "Avoid overhead watering during cool evenings",
        ],
    },
    "Tomato_Leaf_Mold": {
        "crop": "Tomato",
        "disease": "Leaf Mold",
        "short_name": "Tomato Leaf Mold",
        "severity": "medium",
        "severity_label": "Moderate Risk",
        "severity_level": 1,
        "pathogen": "Passalora fulva / Fulvia fulva (fungus)",
        "summary": (
            "Leaf mold thrives in high humidity (especially greenhouses), producing pale "
            "yellow patches on the upper leaf surface and olive-velvet mold underneath."
        ),
        "symptoms": [
            "Pale green to yellow diffuse spots on upper leaf surfaces",
            "Velvety olive-green to grayish-purple mold on the leaf underside",
            "Leaves curl upward, turn brown, and dry out",
        ],
        "actions": [
            "Increase ventilation and lower relative humidity below 85%",
            "Remove severely infected leaves carefully to limit spore release",
            "Apply a targeted fungicide if infection spreads aggressively",
        ],
        "prevention": [
            "Plant leaf-mold-resistant greenhouse varieties",
            "Avoid wetting foliage when watering",
            "Disinfect greenhouse structures between growing cycles",
        ],
    },
    "Tomato_Septoria_leaf_spot": {
        "crop": "Tomato",
        "disease": "Septoria Leaf Spot",
        "short_name": "Septoria Leaf Spot",
        "severity": "high",
        "severity_label": "High Risk",
        "severity_level": 2,
        "pathogen": "Septoria lycopersici (fungus)",
        "summary": (
            "Septoria leaf spot produces numerous small, circular spots with light gray "
            "centers and dark brown borders, causing severe lower-canopy defoliation."
        ),
        "symptoms": [
            "Many small circular spots (2–5 mm) with dark brown edges",
            "Pale gray or tan center containing tiny black fungal specks (pycnidia)",
            "Rapid yellowing and drop of lower leaves",
        ],
        "actions": [
            "Trim off infected lower leaves using sanitized shears",
            "Apply copper or broad-spectrum fungicide at regular intervals",
            "Apply mulch to prevent rain from splashing soil spores onto leaves",
        ],
        "prevention": [
            "Remove all tomato debris and nightshade weeds after harvest",
            "Stake plants for good air circulation",
            "Rotate out of tomatoes for at least 2–3 years",
        ],
    },
    "Tomato_Spider_mites_Two_spotted_spider_mite": {
        "crop": "Tomato",
        "disease": "Two-Spotted Spider Mite",
        "short_name": "Spider Mites",
        "severity": "medium",
        "severity_label": "Moderate Risk",
        "severity_level": 1,
        "pathogen": "Tetranychus urticae (arachnid pest)",
        "summary": (
            "Two-spotted spider mites feed on plant sap from the underside of leaves, "
            "causing fine yellow stippling, bronzing, and delicate silk webbing."
        ),
        "symptoms": [
            "Tiny pale yellow or white speckled stippling across the leaf",
            "Bronzed, dry, or dusty appearance in severe infestations",
            "Fine silky webbing on leaf undersides and stems",
        ],
        "actions": [
            "Spray leaf undersides firmly with water to dislodge mites",
            "Apply insecticidal soap, horticultural oil, or neem oil",
            "Encourage beneficial predatory mites where possible",
        ],
        "prevention": [
            "Keep plants well watered; drought stress accelerates mite outbreaks",
            "Avoid broad-spectrum insecticides that kill natural predators",
            "Inspect undersides of leaves weekly during hot, dry weather",
        ],
    },
    "Tomato__Target_Spot": {
        "crop": "Tomato",
        "disease": "Target Spot",
        "short_name": "Tomato Target Spot",
        "severity": "medium",
        "severity_label": "Moderate Risk",
        "severity_level": 1,
        "pathogen": "Corynespora cassiicola (fungus)",
        "summary": (
            "Target spot creates small brown lesions with pale centers and concentric "
            "rings that can enlarge and cause early defoliation in warm, humid climates."
        ),
        "symptoms": [
            "Circular brown spots with lighter centers and dark rings",
            "Yellowing around clustered spots on lower to mid canopy",
            "Lesions may expand and cause leaves to wither and drop",
        ],
        "actions": [
            "Remove infected leaves to reduce inoculum",
            "Improve airflow through pruning and wider spacing",
            "Apply an appropriate fungicide according to local guidelines",
        ],
        "prevention": [
            "Avoid prolonged leaf wetness from overhead irrigation",
            "Rotate crops and clear fallen plant residue",
            "Monitor lower foliage during warm, rainy periods",
        ],
    },
    "Tomato__Tomato_YellowLeaf__Curl_Virus": {
        "crop": "Tomato",
        "disease": "Yellow Leaf Curl Virus (TYLCV)",
        "short_name": "Tomato TYLCV",
        "severity": "critical",
        "severity_label": "Critical Risk",
        "severity_level": 3,
        "pathogen": "Begomovirus (transmitted by whiteflies)",
        "summary": (
            "TYLCV is a devastating viral disease transmitted by whiteflies (Bemisia tabaci). "
            "It causes upward leaf curling, yellowing margins, and severe stunting."
        ),
        "symptoms": [
            "Upward cupping and curling of young leaflets",
            "Bright yellow discoloration along leaf margins and between veins",
            "Stunted plant growth and sharp reduction in fruit set",
        ],
        "actions": [
            "Rogue (remove and destroy) severely infected plants early",
            "Control whitefly vectors using yellow sticky traps or approved treatments",
            "Do not save seeds or cuttings from infected plants",
        ],
        "prevention": [
            "Plant TYLCV-resistant tomato hybrids",
            "Use fine insect-proof netting over seedling nurseries",
            "Remove weed hosts that shelter whiteflies around the field",
        ],
    },
    "Tomato__Tomato_mosaic_virus": {
        "crop": "Tomato",
        "disease": "Tomato Mosaic Virus (ToMV)",
        "short_name": "Tomato Mosaic Virus",
        "severity": "high",
        "severity_label": "High Risk",
        "severity_level": 2,
        "pathogen": "Tobamovirus (mechanically transmitted)",
        "summary": (
            "ToMV is a highly contagious virus spread easily through hands, tools, and "
            "plant contact, creating mottled light-and-dark green mosaic patterns."
        ),
        "symptoms": [
            "Mottled light-green and dark-green mosaic patterning on leaves",
            "Mild curling, narrowing, or distortion of young foliage",
            "Reduced plant vigor and uneven fruit ripening",
        ],
        "actions": [
            "Remove and dispose of infected plants — do not compost",
            "Wash hands thoroughly with soap and sanitize tools with bleach or milk solution",
            "Minimize unnecessary touching of healthy plants after handling suspects",
        ],
        "prevention": [
            "Choose ToMV-resistant tomato varieties",
            "Use certified, virus-free seeds and clean potting media",
            "Avoid tobacco products near tomato seedlings",
        ],
    },
    "Tomato_healthy": {
        "crop": "Tomato",
        "disease": "Healthy",
        "short_name": "Healthy Tomato",
        "severity": "none",
        "severity_label": "No Disease Detected",
        "severity_level": 0,
        "pathogen": "None (healthy Solanum lycopersicum foliage)",
        "summary": (
            "The tomato leaf appears healthy and vigorous, with even green coloration "
            "and no visible spots, blights, mold, curling, or mosaic mottling."
        ),
        "symptoms": [
            "Uniform vibrant green color across the leaflet",
            "No concentric spots, halos, stippling, or velvet mold",
            "Normal leaf shape without upward curling or distortion",
        ],
        "actions": [
            "Continue balanced watering and NPK fertilization",
            "Inspect leaf undersides weekly for mites or whiteflies",
            "Maintain good spacing and stake plants as they grow",
        ],
        "prevention": [
            "Mulch the soil surface to stabilize moisture and reduce splash",
            "Water at the base of plants early in the day",
            "Rotate crops annually to prevent soil-borne diseases",
        ],
    },
}


def _parse_class_label(label: str) -> tuple[str, str]:
    """Turn a raw folder label like 'Tomato_Late_blight' into ('Tomato', 'Late blight')."""
    if "___" in label:
        crop, disease = label.split("___", 1)
    else:
        parts = label.replace("__", "_").split("_", 1)
        crop = parts[0]
        disease = parts[1] if len(parts) > 1 else "Unknown"
    crop_clean = crop.replace("_", " ").strip().title()
    disease_clean = disease.replace("_", " ").strip()
    return crop_clean, disease_clean


def get_disease_info(label: str) -> dict:
    """Return agronomic metadata for a predicted class label with a safe fallback."""
    if label in DISEASE_INFO:
        return DISEASE_INFO[label]

    crop, disease = _parse_class_label(label)
    is_healthy = "healthy" in disease.lower()
    return {
        "crop": crop,
        "disease": "Healthy" if is_healthy else disease.title(),
        "short_name": label.replace("___", " — ").replace("_", " "),
        "severity": "none" if is_healthy else "medium",
        "severity_label": "No Disease Detected" if is_healthy else "Review Recommended",
        "severity_level": 0 if is_healthy else 1,
        "pathogen": "None" if is_healthy else "See agricultural extension guidance",
        "summary": (
            f"Predicted {crop} leaf status: {disease.replace('_', ' ')}."
        ),
        "symptoms": [],
        "actions": [
            "Continue regular monitoring and balanced irrigation."
            if is_healthy
            else "Verify symptoms carefully and consult a local agricultural specialist."
        ],
        "prevention": [],
    }
