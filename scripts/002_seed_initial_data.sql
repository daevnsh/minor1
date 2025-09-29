-- Seed initial data for crop disease prediction system

-- Insert common crop types
INSERT INTO public.crop_types (name, scientific_name, description) VALUES
('Tomato', 'Solanum lycopersicum', 'Popular vegetable crop, susceptible to various fungal and bacterial diseases'),
('Potato', 'Solanum tuberosum', 'Staple crop, prone to blight and other diseases'),
('Corn', 'Zea mays', 'Major cereal grain, affected by rust and smut diseases'),
('Wheat', 'Triticum aestivum', 'Primary cereal crop, susceptible to rust and powdery mildew'),
('Rice', 'Oryza sativa', 'Staple grain crop, affected by blast and bacterial diseases'),
('Apple', 'Malus domestica', 'Fruit crop, prone to scab and fire blight'),
('Grape', 'Vitis vinifera', 'Fruit crop for wine and table grapes, affected by downy mildew'),
('Cotton', 'Gossypium hirsutum', 'Fiber crop, susceptible to bollworm and fungal diseases'),
('Soybean', 'Glycine max', 'Legume crop, affected by rust and root rot'),
('Bell Pepper', 'Capsicum annuum', 'Vegetable crop, prone to bacterial spot and anthracnose')
ON CONFLICT (name) DO NOTHING;

-- Insert common disease types
INSERT INTO public.disease_types (name, scientific_name, description, symptoms, causes) VALUES
('Tomato Late Blight', 'Phytophthora infestans', 'Devastating fungal disease affecting tomatoes and potatoes', 
 ARRAY['Dark brown spots on leaves', 'White fuzzy growth on leaf undersides', 'Fruit rot', 'Plant collapse'],
 ARRAY['High humidity', 'Cool temperatures', 'Poor air circulation', 'Infected plant debris']),

('Tomato Early Blight', 'Alternaria solani', 'Common fungal disease causing leaf spots and fruit rot',
 ARRAY['Concentric ring spots on leaves', 'Yellowing leaves', 'Fruit lesions', 'Stem cankers'],
 ARRAY['Warm humid weather', 'Plant stress', 'Poor nutrition', 'Overhead watering']),

('Tomato Bacterial Spot', 'Xanthomonas campestris', 'Bacterial disease affecting leaves and fruits',
 ARRAY['Small dark spots on leaves', 'Fruit scab', 'Leaf yellowing', 'Defoliation'],
 ARRAY['Warm wet weather', 'Contaminated seeds', 'Splashing water', 'Wounds in plants']),

('Potato Blight', 'Phytophthora infestans', 'Serious fungal disease of potato crops',
 ARRAY['Brown lesions on leaves', 'White mold on stems', 'Tuber rot', 'Plant death'],
 ARRAY['Cool moist conditions', 'Poor drainage', 'Infected seed potatoes', 'Wind dispersal']),

('Corn Rust', 'Puccinia sorghi', 'Fungal disease causing rust-colored pustules',
 ARRAY['Orange-red pustules on leaves', 'Yellowing leaves', 'Reduced yield', 'Premature senescence'],
 ARRAY['High humidity', 'Moderate temperatures', 'Dense planting', 'Susceptible varieties']),

('Wheat Powdery Mildew', 'Blumeria graminis', 'Fungal disease creating white powdery coating',
 ARRAY['White powdery patches', 'Yellowing leaves', 'Stunted growth', 'Reduced grain quality'],
 ARRAY['High humidity', 'Moderate temperatures', 'Poor air circulation', 'Dense canopy']),

('Apple Scab', 'Venturia inaequalis', 'Fungal disease affecting apple trees',
 ARRAY['Dark scabby lesions on fruit', 'Olive-green spots on leaves', 'Premature leaf drop', 'Cracked fruit'],
 ARRAY['Wet spring weather', 'Poor air circulation', 'Infected fallen leaves', 'Susceptible varieties']),

('Grape Downy Mildew', 'Plasmopara viticola', 'Fungal disease of grapevines',
 ARRAY['Yellow oil spots on leaves', 'White downy growth', 'Brown leaf patches', 'Fruit rot'],
 ARRAY['Warm humid conditions', 'Poor ventilation', 'Overhead irrigation', 'Dense foliage']),

('Healthy Plant', 'N/A', 'No disease detected - plant appears healthy',
 ARRAY['Green healthy foliage', 'Normal growth', 'No visible symptoms', 'Good vigor'],
 ARRAY['Proper care', 'Good growing conditions', 'Disease prevention', 'Healthy environment'])
ON CONFLICT DO NOTHING;

-- Insert treatment recommendations
INSERT INTO public.treatment_recommendations (disease_type_id, severity_level, treatment_type, treatment_name, description, application_method, dosage, frequency, duration, precautions, cost_estimate, effectiveness_rating) 
SELECT 
  dt.id,
  'Low',
  'organic',
  'Neem Oil Spray',
  'Natural fungicide effective against early stages of fungal diseases',
  'Foliar spray',
  '2-3 ml per liter of water',
  'Weekly',
  '3-4 weeks',
  ARRAY['Apply in evening', 'Avoid during flowering', 'Test on small area first'],
  15.00,
  4
FROM public.disease_types dt WHERE dt.name LIKE '%Blight%' OR dt.name LIKE '%Rust%';

INSERT INTO public.treatment_recommendations (disease_type_id, severity_level, treatment_type, treatment_name, description, application_method, dosage, frequency, duration, precautions, cost_estimate, effectiveness_rating)
SELECT 
  dt.id,
  'Medium',
  'chemical',
  'Copper Fungicide',
  'Broad-spectrum fungicide for moderate disease control',
  'Foliar spray',
  '2-3 grams per liter',
  'Bi-weekly',
  '4-6 weeks',
  ARRAY['Wear protective equipment', 'Follow label instructions', 'Avoid copper buildup'],
  25.00,
  4
FROM public.disease_types dt WHERE dt.name NOT LIKE '%Healthy%';

INSERT INTO public.treatment_recommendations (disease_type_id, severity_level, treatment_type, treatment_name, description, application_method, dosage, frequency, duration, precautions, cost_estimate, effectiveness_rating)
SELECT 
  dt.id,
  'High',
  'chemical',
  'Systemic Fungicide',
  'Strong systemic treatment for severe infections',
  'Soil drench and foliar spray',
  'As per manufacturer guidelines',
  'Weekly',
  '6-8 weeks',
  ARRAY['Professional application recommended', 'Strict safety protocols', 'Monitor for resistance'],
  50.00,
  5
FROM public.disease_types dt WHERE dt.name NOT LIKE '%Healthy%';
