"""
AI-powered crop disease detection system using pre-trained models
This script demonstrates the ML backend for disease classification
"""

import os
import json
import numpy as np
from PIL import Image
import requests
from io import BytesIO
import random
from datetime import datetime

# Simulated AI model responses (in real implementation, this would use actual ML models)
class CropDiseaseDetector:
    def __init__(self):
        # In a real implementation, you would load actual models here
        # For demo purposes, we'll simulate realistic AI responses
        self.disease_database = {
            'tomato_late_blight': {
                'name': 'Tomato Late Blight',
                'confidence_range': (0.75, 0.95),
                'severity_factors': ['leaf_coverage', 'stem_involvement', 'fruit_damage']
            },
            'tomato_early_blight': {
                'name': 'Tomato Early Blight', 
                'confidence_range': (0.70, 0.90),
                'severity_factors': ['spot_size', 'leaf_yellowing', 'defoliation']
            },
            'tomato_bacterial_spot': {
                'name': 'Tomato Bacterial Spot',
                'confidence_range': (0.65, 0.88),
                'severity_factors': ['spot_density', 'fruit_involvement', 'leaf_damage']
            },
            'potato_blight': {
                'name': 'Potato Blight',
                'confidence_range': (0.80, 0.95),
                'severity_factors': ['lesion_size', 'tuber_involvement', 'plant_death']
            },
            'corn_rust': {
                'name': 'Corn Rust',
                'confidence_range': (0.72, 0.92),
                'severity_factors': ['pustule_density', 'leaf_coverage', 'plant_vigor']
            },
            'healthy': {
                'name': 'Healthy Plant',
                'confidence_range': (0.85, 0.98),
                'severity_factors': []
            }
        }
    
    def preprocess_image(self, image_data):
        """Preprocess image for AI model input"""
        try:
            # In real implementation, this would resize, normalize, etc.
            if isinstance(image_data, str):
                # If it's a URL, download the image
                response = requests.get(image_data)
                image = Image.open(BytesIO(response.content))
            else:
                image = Image.open(BytesIO(image_data))
            
            # Convert to RGB if needed
            if image.mode != 'RGB':
                image = image.convert('RGB')
            
            # Resize to model input size (typically 224x224 for most models)
            image = image.resize((224, 224))
            
            return np.array(image)
        except Exception as e:
            print(f"Error preprocessing image: {e}")
            return None
    
    def detect_disease(self, image_data, crop_type="tomato"):
        """
        Main disease detection function
        In real implementation, this would use actual ML models like:
        - TensorFlow/Keras models
        - PyTorch models  
        - Hugging Face transformers
        - Custom trained CNNs
        """
        
        # Preprocess image
        processed_image = self.preprocess_image(image_data)
        if processed_image is None:
            return None
        
        # Simulate AI model inference
        # In real implementation, this would be model.predict(processed_image)
        analysis_result = self._simulate_ai_inference(processed_image, crop_type)
        
        return analysis_result
    
    def _simulate_ai_inference(self, image_array, crop_type):
        """
        Simulate realistic AI model responses
        In production, replace with actual model inference
        """
        
        # Simulate processing time
        import time
        time.sleep(0.5)  # Simulate model inference time
        
        # Select disease based on crop type and random factors
        possible_diseases = []
        if crop_type.lower() in ['tomato', 'tomatoes']:
            possible_diseases = ['tomato_late_blight', 'tomato_early_blight', 'tomato_bacterial_spot', 'healthy']
        elif crop_type.lower() in ['potato', 'potatoes']:
            possible_diseases = ['potato_blight', 'healthy']
        elif crop_type.lower() in ['corn', 'maize']:
            possible_diseases = ['corn_rust', 'healthy']
        else:
            possible_diseases = ['healthy']
        
        # Weighted random selection (healthy plants are more common)
        weights = [0.3, 0.25, 0.2, 0.25] if len(possible_diseases) == 4 else [0.4, 0.6]
        if len(possible_diseases) == 1:
            weights = [1.0]
        elif len(possible_diseases) == 2:
            weights = [0.3, 0.7]  # 30% disease, 70% healthy
        
        detected_disease = np.random.choice(possible_diseases, p=weights)
        disease_info = self.disease_database[detected_disease]
        
        # Generate confidence score within realistic range
        confidence = np.random.uniform(*disease_info['confidence_range'])
        
        # Determine severity if disease is detected
        severity = 'None'
        if detected_disease != 'healthy':
            severity_levels = ['Low', 'Medium', 'High']
            severity_weights = [0.5, 0.3, 0.2]  # Most diseases caught early
            severity = np.random.choice(severity_levels, p=severity_weights)
        
        # Generate analysis metadata
        metadata = {
            'model_version': '1.2.3',
            'processing_time_ms': np.random.randint(200, 800),
            'image_quality_score': np.random.uniform(0.7, 1.0),
            'detection_algorithm': 'CNN-ResNet50',
            'confidence_threshold': 0.6,
            'preprocessing_steps': ['resize', 'normalize', 'augment'],
            'feature_extraction': 'deep_features',
            'classification_method': 'softmax'
        }
        
        return {
            'disease_name': disease_info['name'],
            'confidence_score': round(confidence, 4),
            'severity_level': severity,
            'metadata': metadata,
            'recommendations': self._generate_recommendations(detected_disease, severity),
            'analysis_timestamp': datetime.now().isoformat()
        }
    
    def _generate_recommendations(self, disease_key, severity):
        """Generate treatment recommendations based on detected disease and severity"""
        
        if disease_key == 'healthy':
            return {
                'immediate_actions': ['Continue current care routine', 'Monitor regularly'],
                'preventive_measures': ['Maintain good hygiene', 'Ensure proper nutrition'],
                'monitoring_schedule': 'Weekly visual inspection'
            }
        
        recommendations = {
            'immediate_actions': [],
            'treatment_options': [],
            'preventive_measures': [],
            'monitoring_schedule': 'Daily for first week, then weekly'
        }
        
        if severity == 'Low':
            recommendations['immediate_actions'] = [
                'Remove affected leaves',
                'Improve air circulation',
                'Apply organic fungicide'
            ]
            recommendations['treatment_options'] = ['Neem oil spray', 'Copper fungicide']
            
        elif severity == 'Medium':
            recommendations['immediate_actions'] = [
                'Isolate affected plants',
                'Remove severely affected parts',
                'Apply systemic treatment'
            ]
            recommendations['treatment_options'] = ['Copper fungicide', 'Systemic fungicide']
            
        elif severity == 'High':
            recommendations['immediate_actions'] = [
                'Quarantine affected area',
                'Consider plant removal',
                'Professional consultation recommended'
            ]
            recommendations['treatment_options'] = ['Systemic fungicide', 'Professional treatment']
        
        recommendations['preventive_measures'] = [
            'Improve drainage',
            'Reduce humidity',
            'Space plants properly',
            'Use disease-resistant varieties'
        ]
        
        return recommendations

# Example usage and testing
if __name__ == "__main__":
    detector = CropDiseaseDetector()
    
    # Test with sample data
    print("Testing AI Disease Detection System...")
    
    # Simulate image analysis
    test_crops = ['tomato', 'potato', 'corn']
    
    for crop in test_crops:
        print(f"\n--- Testing {crop.title()} Disease Detection ---")
        
        # In real implementation, you would pass actual image data
        result = detector.detect_disease(None, crop)  # None for demo
        
        if result:
            print(f"Disease: {result['disease_name']}")
            print(f"Confidence: {result['confidence_score']:.2%}")
            print(f"Severity: {result['severity_level']}")
            print(f"Processing Time: {result['metadata']['processing_time_ms']}ms")
            print(f"Immediate Actions: {', '.join(result['recommendations']['immediate_actions'])}")
        else:
            print("Analysis failed")
    
    print("\nAI Disease Detection System test completed!")
