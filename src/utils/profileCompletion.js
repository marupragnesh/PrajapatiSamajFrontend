/**
 * Computes profile completion percentage across all 35 mandatory & optional fields
 * (intentionally excluding alternateMobileNo as requested).
 *
 * Returns { percentage, filledCount, totalCount, missingLabels }.
 */
const COMPLETION_FIELDS = [
  { key: 'name', label: 'First Name', type: 'text' },
  { key: 'surname', label: 'Surname', type: 'text' },
  { key: 'age', label: 'Age', type: 'present' },
  { key: 'gender', label: 'Gender', type: 'present' },
  { key: 'maritalStatus', label: 'Marital Status', type: 'present' },
  { key: 'managedBy', label: 'Managed By', type: 'text' },
  { key: 'motherTongue', label: 'Mother Tongue', type: 'text' },
  { key: 'dateOfBirth', label: 'Date of Birth', type: 'present' },
  { key: 'birthTime', label: 'Birth Time', type: 'text' },
  { key: 'birthPlace', label: 'Birth Place', type: 'text' },
  { key: 'weight', label: 'Weight', type: 'present' },
  { key: 'height', label: 'Height', type: 'text' },
  { key: 'bloodGroup', label: 'Blood Group', type: 'text' },
  { key: 'diet', label: 'Diet', type: 'present' },
  { key: 'rashi', label: 'Rashi', type: 'text' },
  { key: 'gotra', label: 'Gotra', type: 'text' },
  { key: 'religion', label: 'Religion', type: 'text' },
  { key: 'hasMangal', label: 'Mangal Status', type: 'bool' },
  { key: 'hasSani', label: 'Shani Status', type: 'bool' },
  { key: 'fatherName', label: "Father's Name", type: 'text' },
  { key: 'fatherOccupation', label: "Father's Occupation", type: 'text' },
  { key: 'motherName', label: "Mother's Name", type: 'text' },
  { key: 'motherOccupation', label: "Mother's Occupation", type: 'text' },
  { key: 'mobileNo', label: 'Mobile Number', type: 'text' },
  { key: 'addressLine', label: 'Address', type: 'text' },
  { key: 'state', label: 'State', type: 'text' },
  { key: 'city', label: 'City', type: 'text' },
  { key: 'pincode', label: 'Pincode', type: 'text' },
  { key: 'education', label: 'Education', type: 'text' },
  { key: 'profession', label: 'Profession', type: 'text' },
  { key: 'income', label: 'Income', type: 'text' },
  { key: 'hobbies', label: 'Hobbies', type: 'text' },
  { key: 'description', label: 'About Me', type: 'text' },
];

const isFieldFilled = (profile, field) => {
  const val = profile?.[field.key];
  if (field.type === 'bool') return val !== null && val !== undefined;
  if (field.type === 'present') return val !== null && val !== undefined && val !== '';
  return typeof val === 'string' ? val.trim().length > 0 : Boolean(val);
};

export const getProfileCompletion = (profile, photosOverride, expectationsOverride) => {
  if (!profile) {
    return { percentage: 0, filledCount: 0, totalCount: COMPLETION_FIELDS.length + 2, missingLabels: [] };
  }

  let filledCount = 0;
  const missingLabels = [];

  for (const field of COMPLETION_FIELDS) {
    if (isFieldFilled(profile, field)) {
      filledCount++;
    } else {
      missingLabels.push(field.label);
    }
  }

  const photos = photosOverride ?? profile.photos;
  const hasPhoto = Boolean(profile.primaryPhotoUrl || (Array.isArray(photos) && photos.length > 0));
  if (hasPhoto) filledCount++;
  else missingLabels.push('Profile Photo');

  const exp = expectationsOverride ?? profile.expectations;
  const hasExp = Boolean(
    exp &&
      (exp.minAge != null ||
        exp.maxAge != null ||
        exp.preferredMaritalStatus ||
        exp.preferredCity ||
        exp.preferredState ||
        exp.preferredEducation ||
        exp.preferredProfession)
  );
  if (hasExp) filledCount++;
  else missingLabels.push('Partner Expectations');

  const totalCount = COMPLETION_FIELDS.length + 2;
  // Prefer backend-computed percentage when viewing other users (where addressLine/pincode are masked)
  const localPercent = Math.min(100, Math.round((filledCount * 100) / totalCount));
  const percentage =
    typeof profile.completionPercentage === 'number' && !photosOverride && !expectationsOverride
      ? profile.completionPercentage
      : localPercent;

  return { percentage, filledCount, totalCount, missingLabels };
};
