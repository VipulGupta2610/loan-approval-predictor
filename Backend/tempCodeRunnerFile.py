# Encode target column
target_encoder = LabelEncoder()
y_encoded = target_encoder.fit_transform(y_data)

# Encode categorical columns
encoder = LabelEncoder()

x_data['education'] = encoder.fit_transform(x_data['education'])
x_data['self_employed'] = encoder.fit_transform(x_data['self_employed'])

print("\nProcessed Data:")
print(x_data.head())