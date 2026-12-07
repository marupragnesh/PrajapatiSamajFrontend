import { useState } from 'react';
import toast from 'react-hot-toast';
import Spinner from '../common/Spinner';
import { translations } from '../../utils/translations';
import { predictRashiByName, RASHI_OPTIONS } from '../../utils/rashiUtil';
import { POPULAR_HOBBIES } from '../../utils/hobbiesData';
import { INDIAN_MOTHER_TONGUES } from '../../utils/languageData';
import { capitalizeWords, capitalizeSentence, formatOptionalText } from '../../utils/textHelper';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Reusable profile form — used on ProfileSetupPage and EditProfilePage.
 * Organized into default-closed collapsible accordions (group wise).
 * Auto-expands accordion sections containing validation errors upon form submit.
 * Supports English & Gujarati language toggle for field labels.
 * Validates essential fields and redirects/scrolls to the missing section with a clear alert.
 */

const FORM_FIELD_ORDER = [
  'name',
  'surname',
  'age',
  'gender',
  'maritalStatus',
  'dateOfBirth',
  'birthTime',
  'weight',
  'birthPlace',
  'diet',
  'fatherName',
  'motherName',
  'mobileNo',
  'alternateMobileNo',
  'addressLine',
  'state',
  'city',
  'pincode',
  'education',
  'profession',
];

const FIELD_METADATA = {
  name:              { label: 'First Name',            labelGu: 'નામ',             section: 'personal',  sectionTitle: 'Personal Information',        sectionTitleGu: 'વ્યક્તિગત વિગત' },
  surname:           { label: 'Surname',               labelGu: 'અટક',             section: 'personal',  sectionTitle: 'Personal Information',        sectionTitleGu: 'વ્યક્તિગત વિગત' },
  age:               { label: 'Age',                   labelGu: 'ઉંમર',            section: 'personal',  sectionTitle: 'Personal Information',        sectionTitleGu: 'વ્યક્તિગત વિગત' },
  gender:            { label: 'Gender',                labelGu: 'જાતિ (લિંગ)',     section: 'personal',  sectionTitle: 'Personal Information',        sectionTitleGu: 'વ્યક્તિગત વિગત' },
  maritalStatus:     { label: 'Marital Status',        labelGu: 'વૈવાહિક દરજ્જો',   section: 'personal',  sectionTitle: 'Personal Information',        sectionTitleGu: 'વ્યક્તિગત વિગત' },
  dateOfBirth:       { label: 'Date of Birth',         labelGu: 'જન્મ તારીખ',       section: 'birth',     sectionTitle: 'Birth & Astrological Details', sectionTitleGu: 'જન્મ અને જ્યોતિષ વિગત' },
  birthTime:         { label: 'Birth Time',            labelGu: 'જન્મ સમય',         section: 'birth',     sectionTitle: 'Birth & Astrological Details', sectionTitleGu: 'જન્મ અને જ્યોતિષ વિગત' },
  rashi:             { label: 'Rashi (Zodiac)',        labelGu: 'રાશિ',            section: 'birth',     sectionTitle: 'Birth & Astrological Details', sectionTitleGu: 'જન્મ અને જ્યોતિષ વિગત' },
  weight:            { label: 'Weight',                labelGu: 'વજન',             section: 'birth',     sectionTitle: 'Birth & Astrological Details', sectionTitleGu: 'જન્મ અને જ્યોતિષ વિગત' },
  birthPlace:        { label: 'Birth Place',           labelGu: 'જન્મ સ્થળ',        section: 'birth',     sectionTitle: 'Birth & Astrological Details', sectionTitleGu: 'જન્મ અને જ્યોતિષ વિગત' },
  diet:              { label: 'Dietary Preference',    labelGu: 'ખોરાકની પસંદગી',   section: 'birth',     sectionTitle: 'Birth & Astrological Details', sectionTitleGu: 'જન્મ અને જ્યોતિષ વિગત' },
  fatherName:        { label: 'Father Name',           labelGu: 'પિતાનું નામ',       section: 'family',    sectionTitle: 'Family Information',           sectionTitleGu: 'કુટુંબની વિગત' },
  motherName:        { label: 'Mother Name',           labelGu: 'માતાનું નામ',       section: 'family',    sectionTitle: 'Family Information',           sectionTitleGu: 'કુટુંબની વિગત' },
  mobileNo:          { label: 'Mobile Number',         labelGu: 'મોબાઈલ નંબર',      section: 'contact',   sectionTitle: 'Contact & Address Details',    sectionTitleGu: 'સંપર્ક અને સરનામું' },
  alternateMobileNo: { label: 'Alternate Mobile',      labelGu: 'બીજો મોબાઈલ',      section: 'contact',   sectionTitle: 'Contact & Address Details',    sectionTitleGu: 'સંપર્ક અને સરનામું' },
  addressLine:       { label: 'Residential Address',   labelGu: 'ઘરનું સરનામું',   section: 'contact',   sectionTitle: 'Contact & Address Details',    sectionTitleGu: 'સંપર્ક અને સરનામું' },
  state:             { label: 'State',                 labelGu: 'રાજ્ય',            section: 'contact',   sectionTitle: 'Contact & Address Details',    sectionTitleGu: 'સંપર્ક અને સરનામું' },
  city:              { label: 'City',                  labelGu: 'શહેર',            section: 'contact',   sectionTitle: 'Contact & Address Details',    sectionTitleGu: 'સંપર્ક અને સરનામું' },
  pincode:           { label: 'Pincode',               labelGu: 'પીનકોડ',          section: 'contact',   sectionTitle: 'Contact & Address Details',    sectionTitleGu: 'સંપર્ક અને સરનામું' },
  education:         { label: 'Education',             labelGu: 'શિક્ષણ',          section: 'education', sectionTitle: 'Education & Career',           sectionTitleGu: 'શિક્ષણ અને કારકિર્દી' },
  profession:        { label: 'Occupation/Profession', labelGu: 'વ્યવસાય',        section: 'education', sectionTitle: 'Education & Career',           sectionTitleGu: 'શિક્ષણ અને કારકિર્દી' },
};

const DIET_OPTIONS = [
  { value: '', label: 'Select dietary preference' },
  { value: 'VEG', label: 'Vegetarian (શાકાહારી)' },
  { value: 'VEG_EGG', label: 'Veg + Egg Only (ઈંડાહારી)' },
  { value: 'NON_VEG', label: 'Non-Vegetarian (અશાકાહારી)' },
  { value: 'VEGAN', label: 'Vegan (વીગન)' },
];

const BLOOD_GROUP_OPTIONS = [
  { value: '', label: 'Select blood group (Optional)' },
  { value: 'A+', label: 'A+' },
  { value: 'A-', label: 'A-' },
  { value: 'B+', label: 'B+' },
  { value: 'B-', label: 'B-' },
  { value: 'AB+', label: 'AB+' },
  { value: 'AB-', label: 'AB-' },
  { value: 'O+', label: 'O+' },
  { value: 'O-', label: 'O-' },
];

const HOURS_OPTIONS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const MINUTES_OPTIONS = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
const PERIOD_OPTIONS = ['AM', 'PM'];

const parseBirthTime = (timeStr) => {
  if (!timeStr) return { hour: '09', minute: '00', period: 'AM' };
  const match = String(timeStr).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (match) {
    let h = match[1].padStart(2, '0');
    let m = match[2];
    let p = match[3].toUpperCase();
    if (Number(h) >= 1 && Number(h) <= 12) {
      return { hour: h, minute: m, period: p };
    }
  }
  return { hour: '09', minute: '00', period: 'AM' };
};

const ProfileForm = ({
  initialData = {},
  onSubmit,
  loading,
  serverError,
  submitLabel = 'Save Profile',
}) => {
  const { lang, setLang } = useLanguage();
  const t = translations[lang] || translations.en;

  const toggleLanguage = (selectedLang) => {
    setLang(selectedLang);
  };

  const initialTime = parseBirthTime(initialData.birthTime);
  const [timeHour, setTimeHour] = useState(initialTime.hour);
  const [timeMinute, setTimeMinute] = useState(initialTime.minute);
  const [timePeriod, setTimePeriod] = useState(initialTime.period);

  const initialName = initialData.name || (initialData.fullName ? initialData.fullName.split(' ')[0] : '');
  const initialRashi = initialData.rashi || predictRashiByName(initialName) || '';
  const [isRashiManual, setIsRashiManual] = useState(Boolean(initialData.rashi));

  const [form, setForm] = useState({
    name:              initialName,
    surname:           initialData.surname           || (initialData.fullName ? initialData.fullName.substring(initialData.fullName.indexOf(' ') + 1) : ''),
    age:               initialData.age               || '',
    gender:            initialData.gender            || '',
    maritalStatus:     initialData.maritalStatus     || '',
    city:              initialData.city              || '',
    mobileNo:          initialData.mobileNo          || '',
    alternateMobileNo: initialData.alternateMobileNo || '',
    addressLine:       initialData.addressLine       || '',
    state:             initialData.state             || '',
    pincode:           initialData.pincode           || '',
    education:         initialData.education         || '',
    profession:        initialData.profession        || '',
    dateOfBirth:       initialData.dateOfBirth       || '',
    birthTime:         initialData.birthTime         || `${initialTime.hour}:${initialTime.minute} ${initialTime.period}`,
    weight:            initialData.weight !== undefined && initialData.weight !== null ? initialData.weight : '',
    bloodGroup:        initialData.bloodGroup        || '',
    birthPlace:        initialData.birthPlace        || '',
    rashi:             initialRashi,
    hasMangal:         initialData.hasMangal !== undefined ? initialData.hasMangal : null,
    hasSani:           initialData.hasSani !== undefined ? initialData.hasSani : null,
    height:            initialData.height            || '',
    income:            initialData.income            || '',
    gotra:             initialData.gotra             || '',
    diet:              initialData.diet              || '',
    religion:          initialData.religion          || '',
    fatherName:        initialData.fatherName        || '',
    fatherOccupation:  initialData.fatherOccupation  || '',
    motherName:        initialData.motherName        || '',
    motherOccupation:  initialData.motherOccupation  || '',
    description:       initialData.description       || '',
    motherTongue:      initialData.motherTongue      || 'Gujarati',
    siblings:          Array.isArray(initialData.siblings) ? initialData.siblings.slice(0, 4) : [],
    hobbies:           initialData.hobbies           || 'Watching Movies, Listening to Music',
    managedBy:         initialData.managedBy         || 'Self',
  });

  const [errors, setErrors] = useState({});

  // Accordions state — default closed for every group
  const [openSections, setOpenSections] = useState({
    personal: false,
    birth: false,
    family: false,
    contact: false,
    education: false,
    about: false,
  });

  const toggleSection = (key) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = 'First name is required';
    else if (form.name.length > 50) newErrors.name = 'Max 50 characters';

    if (!form.surname.trim()) newErrors.surname = 'Surname is required';
    else if (form.surname.length > 50) newErrors.surname = 'Max 50 characters';

    if (!form.age) newErrors.age = 'Age is required';
    else if (Number(form.age) < 18 || Number(form.age) > 80) newErrors.age = 'Age must be between 18 and 80';

    if (!form.gender) newErrors.gender = 'Gender is required';
    if (!form.maritalStatus) newErrors.maritalStatus = 'Marital status is required';
    if (!form.city.trim()) newErrors.city = 'City is required';

    if (!form.mobileNo.trim()) newErrors.mobileNo = 'Mobile number is required';
    else if (!/^[6-9][0-9]{9}$/.test(form.mobileNo)) newErrors.mobileNo = 'Enter a valid 10-digit mobile number';

    if (form.alternateMobileNo && !/^[6-9][0-9]{9}$/.test(form.alternateMobileNo)) {
      newErrors.alternateMobileNo = 'Enter a valid 10-digit alternate mobile number';
    }

    if (!form.addressLine.trim()) newErrors.addressLine = 'Address is required';
    if (!form.state.trim()) newErrors.state = 'State is required';

    if (!form.pincode.trim()) newErrors.pincode = 'Pincode is required';
    else if (!/^[0-9]{6}$/.test(form.pincode)) newErrors.pincode = 'Enter a valid 6-digit pincode';

    if (!form.education.trim()) newErrors.education = 'Education is required';
    if (!form.profession.trim()) newErrors.profession = 'Occupation or Profession is required';

    if (!form.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!form.birthTime.trim()) newErrors.birthTime = 'Date of birth time is required';

    if (form.weight === '' || form.weight === null || form.weight === undefined) newErrors.weight = 'Weight is required';
    else if (isNaN(Number(form.weight)) || Number(form.weight) <= 0 || Number(form.weight) > 300) {
      newErrors.weight = 'Weight must be a valid number between 1 and 300 kg';
    }

    if (!form.birthPlace.trim()) newErrors.birthPlace = 'Place where you born is required';

    if (!form.diet) newErrors.diet = 'Dietary preference is required';

    if (!form.fatherName.trim()) newErrors.fatherName = 'Father name is required';
    if (!form.motherName.trim()) newErrors.motherName = 'Mother name is required';

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setForm((prev) => ({ ...prev, [name]: checked }));
    } else if (name === 'name') {
      const autoRashi = !isRashiManual ? predictRashiByName(value) : null;
      setForm((prev) => ({
        ...prev,
        name: value,
        ...(autoRashi ? { rashi: autoRashi } : {}),
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const setToggleValue = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);

      // Auto-expand any accordion sections that have errors
      const personalErr  = ['name', 'surname', 'age', 'gender', 'maritalStatus'].some((k) => validationErrors[k]);
      const birthErr     = ['dateOfBirth', 'birthTime', 'weight', 'bloodGroup', 'birthPlace', 'diet'].some((k) => validationErrors[k]);
      const familyErr    = ['fatherName', 'motherName'].some((k) => validationErrors[k]);
      const contactErr   = ['mobileNo', 'alternateMobileNo', 'addressLine', 'state', 'city', 'pincode'].some((k) => validationErrors[k]);
      const educationErr = ['education', 'profession'].some((k) => validationErrors[k]);

      setOpenSections((prev) => ({
        ...prev,
        personal:  personalErr  || prev.personal,
        birth:     birthErr     || prev.birth,
        family:    familyErr    || prev.family,
        contact:   contactErr   || prev.contact,
        education: educationErr || prev.education,
      }));

      // Find the first missing essential field in document order
      const firstErrorKey = FORM_FIELD_ORDER.find((k) => validationErrors[k]) || Object.keys(validationErrors)[0];
      const meta = FIELD_METADATA[firstErrorKey] || {
        label: firstErrorKey,
        section: 'personal',
        sectionTitle: 'Profile Information',
      };

      const errorFieldLabel = lang === 'gu' ? (meta.labelGu || meta.label) : meta.label;
      const errorSectionTitle = lang === 'gu' ? (meta.sectionTitleGu || meta.sectionTitle) : meta.sectionTitle;

      const alertMessage = lang === 'gu'
        ? `જરૂરી વિગત ખૂટે છે: "${errorFieldLabel}" (${errorSectionTitle}) ભરવી જરૂરી છે. કૃપા કરીને તેને ભરો.`
        : `Essential field is missing: "${errorFieldLabel}" in ${errorSectionTitle}. Please fill it to continue.`;

      toast.error(alertMessage, { id: 'essential-field-error', duration: 4500 });

      // Smoothly scroll and redirect user to that section and focus the input field
      setTimeout(() => {
        const inputElement = document.querySelector(`[name="${firstErrorKey}"]`);
        if (inputElement) {
          inputElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          inputElement.focus();
        } else {
          const sectionElement = document.getElementById(`section-${meta.section}`);
          sectionElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150);

      return;
    }
    setErrors({});

    const formattedName = capitalizeWords(form.name);
    const formattedSurname = capitalizeWords(form.surname);

    onSubmit({
      name:              formattedName,
      surname:           formattedSurname,
      fullName:          `${formattedName} ${formattedSurname}`.trim(),
      age:               Number(form.age),
      gender:            form.gender,
      maritalStatus:     form.maritalStatus,
      city:              capitalizeWords(form.city),
      mobileNo:          form.mobileNo.trim(),
      alternateMobileNo: form.alternateMobileNo.trim() || null,
      addressLine:       capitalizeWords(form.addressLine),
      state:             capitalizeWords(form.state),
      pincode:           form.pincode.trim(),
      education:         capitalizeWords(form.education),
      profession:        capitalizeWords(form.profession),
      dateOfBirth:       form.dateOfBirth,
      birthTime:         form.birthTime.trim(),
      weight:            Number(form.weight),
      bloodGroup:        form.bloodGroup || null,
      birthPlace:        capitalizeWords(form.birthPlace),
      hasMangal:         form.hasMangal !== undefined ? form.hasMangal : null,
      hasSani:           form.hasSani !== undefined ? form.hasSani : null,
      fatherName:        capitalizeWords(form.fatherName),
      fatherOccupation:  formatOptionalText(form.fatherOccupation),
      motherName:        capitalizeWords(form.motherName),
      motherOccupation:  formatOptionalText(form.motherOccupation),
      motherTongue:      capitalizeWords(form.motherTongue) || 'Gujarati',
      siblings:          (form.siblings || [])
        .filter((s) => s.name && s.name.trim())
        .slice(0, 4)
        .map((s) => ({
          relation: s.relation || 'Brother',
          name: capitalizeWords(s.name),
          age: s.age ? Number(s.age) : null,
        })),
      description:       formatOptionalText(form.description, capitalizeSentence),
      height:            form.height   || null,
      income:            form.income   || null,
      gotra:             formatOptionalText(form.gotra),
      diet:              form.diet,
      religion:          formatOptionalText(form.religion),
      hobbies:           formatOptionalText(form.hobbies),
      managedBy:         form.managedBy || 'Self',
      rashi:             form.rashi    || null,
    });
  };

  const inputClass =
    'w-full px-4 py-2 rounded-lg border border-border dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary text-sm';

  // Section error counts helper
  const getSectionErrorCount = (fieldKeys) => {
    return fieldKeys.reduce((count, key) => (errors[key] ? count + 1 : count), 0);
  };

  const personalErrorCount  = getSectionErrorCount(['name', 'surname', 'age', 'gender', 'maritalStatus']);
  const birthErrorCount     = getSectionErrorCount(['dateOfBirth', 'birthTime', 'weight', 'bloodGroup', 'birthPlace', 'diet']);
  const familyErrorCount    = getSectionErrorCount(['fatherName', 'motherName']);
  const contactErrorCount   = getSectionErrorCount(['mobileNo', 'alternateMobileNo', 'addressLine', 'state', 'city', 'pincode']);
  const educationErrorCount = getSectionErrorCount(['education', 'profession']);

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>

      {/* ── Language Switcher Bar ── */}
      <div className="flex items-center justify-between p-3 rounded-xl bg-orange-500/10 border border-orange-500/30">
        <span className="text-xs font-semibold text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
          🌐 Form Language / ભાષા:
        </span>
        <div className="flex items-center gap-1 bg-white dark:bg-gray-800 p-1 rounded-lg border border-border dark:border-gray-700">
          <button
            type="button"
            onClick={() => toggleLanguage('gu')}
            className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
              lang === 'gu'
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            ગુજરાતી
          </button>
          <button
            type="button"
            onClick={() => toggleLanguage('en')}
            className={`px-3 py-1 rounded-md text-xs font-bold transition cursor-pointer ${
              lang === 'en'
                ? 'bg-primary text-white shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            English
          </button>
        </div>
      </div>

      {/* ── Missing Essential Field Alert Banner ── */}
      {Object.keys(errors).length > 0 && (
        <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-600 dark:text-red-400 text-xs font-semibold flex items-start gap-2.5 shadow-sm">
          <span className="text-base leading-none shrink-0">⚠️</span>
          <div>
            <p className="font-bold">
              {lang === 'gu'
                ? 'જરૂરી વિગત ખૂટે છે! કૃપા કરીને લાલ રંગથી દર્શાવેલ વિગતો ભરીને આગળ વધો.'
                : 'Essential field is missing! Please fill the highlighted required fields to save and continue.'}
            </p>
          </div>
        </div>
      )}

      {/* ── 1. Personal Information Accordion ── */}
      <AccordionSection
        title={t.personalDetails}
        icon="👤"
        sectionKey="personal"
        isOpen={openSections.personal}
        onToggle={toggleSection}
        hasError={personalErrorCount > 0}
        errorCount={personalErrorCount}
      >
        <Field label={t.managedBy || 'Profile Managed By'}>
          <select name="managedBy" value={form.managedBy} onChange={handleChange} className={inputClass}>
            <option value="Self">{t.managedBySelf || 'Self (Creating for Myself)'}</option>
            <option value="Father">{t.managedByFather || 'Father (Creating for Daughter / Son)'}</option>
            <option value="Mother">{t.managedByMother || 'Mother (Creating for Daughter / Son)'}</option>
            <option value="Brother">{t.managedByBrother || 'Brother (Creating for Sibling)'}</option>
            <option value="Sister">{t.managedBySister || 'Sister (Creating for Sibling)'}</option>
            <option value="Relative">{t.managedByRelative || 'Relative'}</option>
            <option value="Friend">{t.managedByFriend || 'Friend'}</option>
          </select>
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.name} *`} error={errors.name}>
            <input name="name" value={form.name} onChange={handleChange}
              placeholder="Rahul" className={inputClass} />
          </Field>

          <Field label={`${t.surname} *`} error={errors.surname}>
            <input name="surname" value={form.surname} onChange={handleChange}
              placeholder="Prajapati" className={inputClass} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.age} *`} error={errors.age}>
            <input type="number" name="age" value={form.age} onChange={handleChange}
              min={18} max={80} placeholder="25" className={inputClass} />
          </Field>
          <Field label={`${t.gender} *`} error={errors.gender}>
            <select name="gender" value={form.gender} onChange={handleChange} className={inputClass}>
              <option value="">Select gender</option>
              <option value="MALE">{t.male}</option>
              <option value="FEMALE">{t.female}</option>
              <option value="PREFER_NOT_TO_SAY">{t.preferNotToSay}</option>
            </select>
          </Field>
        </div>

        <Field label={`${t.maritalStatus} *`} error={errors.maritalStatus}>
          <select name="maritalStatus" value={form.maritalStatus} onChange={handleChange} className={inputClass}>
            <option value="">{lang === 'gu' ? 'વૈવાહિક સ્થિતિ પસંદ કરો' : 'Select marital status'}</option>
            <option value="SINGLE">{t.maritalStatusSingle}</option>
            <option value="DIVORCED">{t.maritalStatusDivorced}</option>
            <option value="WIDOWED">{t.maritalStatusWidowed}</option>
          </select>
        </Field>

        <Field label={lang === 'gu' ? 'માતૃભાષા (Mother Tongue)' : 'Mother Tongue'}>
          <input
            type="text"
            name="motherTongue"
            list="edit-mother-tongue-list"
            value={form.motherTongue || ''}
            onChange={handleChange}
            placeholder={lang === 'gu' ? 'દા.ત. Gujarati, Hindi' : 'e.g. Gujarati, Hindi'}
            className={inputClass}
          />
          <datalist id="edit-mother-tongue-list">
            {INDIAN_MOTHER_TONGUES.map((l) => (
              <option key={l} value={l} />
            ))}
          </datalist>
        </Field>
      </AccordionSection>

      {/* ── 2. Birth & Horoscope Details Accordion ── */}
      <AccordionSection
        title={t.astrologicalDetails}
        icon="📜"
        sectionKey="birth"
        isOpen={openSections.birth}
        onToggle={toggleSection}
        hasError={birthErrorCount > 0}
        errorCount={birthErrorCount}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.dateOfBirth} *`} error={errors.dateOfBirth}>
            <input type="date" name="dateOfBirth" value={form.dateOfBirth} onChange={handleChange}
              className={inputClass} />
          </Field>
          <Field label={`${t.birthTime} (Hour : Minute AM/PM) *`} error={errors.birthTime}>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={timeHour}
                onChange={(e) => {
                  const val = e.target.value;
                  setTimeHour(val);
                  const formatted = `${val}:${timeMinute} ${timePeriod}`;
                  setForm((prev) => ({ ...prev, birthTime: formatted }));
                  if (errors.birthTime) setErrors((prev) => ({ ...prev, birthTime: '' }));
                }}
                className={inputClass}
              >
                {HOURS_OPTIONS.map((h) => (
                  <option key={h} value={h}>{h} Hr</option>
                ))}
              </select>

              <select
                value={timeMinute}
                onChange={(e) => {
                  const val = e.target.value;
                  setTimeMinute(val);
                  const formatted = `${timeHour}:${val} ${timePeriod}`;
                  setForm((prev) => ({ ...prev, birthTime: formatted }));
                  if (errors.birthTime) setErrors((prev) => ({ ...prev, birthTime: '' }));
                }}
                className={inputClass}
              >
                {MINUTES_OPTIONS.map((m) => (
                  <option key={m} value={m}>{m} Min</option>
                ))}
              </select>

              <select
                value={timePeriod}
                onChange={(e) => {
                  const val = e.target.value;
                  setTimePeriod(val);
                  const formatted = `${timeHour}:${timeMinute} ${val}`;
                  setForm((prev) => ({ ...prev, birthTime: formatted }));
                  if (errors.birthTime) setErrors((prev) => ({ ...prev, birthTime: '' }));
                }}
                className={inputClass}
              >
                {PERIOD_OPTIONS.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t.height}>
            <input name="height" value={form.height} onChange={handleChange}
              placeholder="e.g. 5'8&quot;" className={inputClass} />
          </Field>
          <Field label={`${t.weight} *`} error={errors.weight}>
            <input type="number" step="0.01" name="weight" value={form.weight}
              onChange={(e) => {
                const val = e.target.value;
                setForm((prev) => ({ ...prev, weight: val }));
                if (errors.weight) setErrors((prev) => ({ ...prev, weight: '' }));
              }}
              onBlur={(e) => {
                const raw = e.target.value;
                if (raw && !isNaN(Number(raw))) {
                  const rounded = (Math.round(Number(raw) * 100) / 100).toString();
                  setForm((prev) => ({ ...prev, weight: rounded }));
                }
              }}
              placeholder="e.g. 56.38" className={inputClass} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t.bloodGroup} error={errors.bloodGroup}>
            <select name="bloodGroup" value={form.bloodGroup} onChange={handleChange} className={inputClass}>
              {BLOOD_GROUP_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </Field>
          <Field label={`${t.birthPlace} *`} error={errors.birthPlace}>
            <input name="birthPlace" value={form.birthPlace} onChange={handleChange}
              placeholder="e.g. Ahmedabad, Gujarat" className={inputClass} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                {t.rashi || 'Rashi (રાશિ)'}
              </label>
              {form.name && (
                <button
                  type="button"
                  onClick={() => {
                    const auto = predictRashiByName(form.name);
                    if (auto) {
                      setForm((prev) => ({ ...prev, rashi: auto }));
                      setIsRashiManual(false);
                      toast.success(`Rashi detected: ${auto}`);
                    } else {
                      toast('Could not determine Rashi from name. Please select manually.', { icon: 'ℹ️' });
                    }
                  }}
                  className="text-xs text-primary hover:underline font-semibold cursor-pointer"
                  title="Auto-detect Rashi from First Name"
                >
                  ⚡ Auto-detect
                </button>
              )}
            </div>
            <select
              name="rashi"
              value={form.rashi}
              onChange={(e) => {
                setIsRashiManual(true);
                handleChange(e);
              }}
              className={inputClass}
            >
              <option value="">-- Select Rashi / રાશિ પસંદ કરો --</option>
              {RASHI_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.value} ({opt.letters})
                </option>
              ))}
            </select>
            {errors.rashi && <p className="text-error text-xs mt-1">{errors.rashi}</p>}
          </div>

          <Field label={t.gotra}>
            <input name="gotra" value={form.gotra} onChange={handleChange}
              placeholder="e.g. Kashyap" className={inputClass} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Religion">
            <input name="religion" value={form.religion} onChange={handleChange}
              placeholder="Hindu" className={inputClass} />
          </Field>
          <Field label={`${t.diet} *`} error={errors.diet}>
            <select name="diet" value={form.diet} onChange={handleChange} className={inputClass}>
              {DIET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </Field>
        </div>

        {/* 2 Gujarati Toggle / Choice Groups */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              તમને મંગળ છે? (Mangal)
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setToggleValue('hasMangal', true)}
                className={`py-2 px-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer text-center ${
                  form.hasMangal === true
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                હા (Yes)
              </button>
              <button
                type="button"
                onClick={() => setToggleValue('hasMangal', false)}
                className={`py-2 px-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer text-center ${
                  form.hasMangal === false
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                ના (No)
              </button>
              <button
                type="button"
                onClick={() => setToggleValue('hasMangal', null)}
                className={`py-2 px-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer text-center leading-tight flex items-center justify-center ${
                  form.hasMangal === null || form.hasMangal === undefined
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                કહેવા માંગતા નથી
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
              તમને શનિ છે? (Shani)
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                type="button"
                onClick={() => setToggleValue('hasSani', true)}
                className={`py-2 px-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer text-center ${
                  form.hasSani === true
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                હા (Yes)
              </button>
              <button
                type="button"
                onClick={() => setToggleValue('hasSani', false)}
                className={`py-2 px-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer text-center ${
                  form.hasSani === false
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                ના (No)
              </button>
              <button
                type="button"
                onClick={() => setToggleValue('hasSani', null)}
                className={`py-2 px-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer text-center leading-tight flex items-center justify-center ${
                  form.hasSani === null || form.hasSani === undefined
                    ? 'bg-primary text-white border-primary shadow-sm'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-750'
                }`}
              >
                કહેવા માંગતા નથી
              </button>
            </div>
          </div>
        </div>
      </AccordionSection>

      {/* ── 3. Family Details Accordion ── */}
      <AccordionSection
        title={t.familyDetails}
        icon="👨‍👩‍👧"
        sectionKey="family"
        isOpen={openSections.family}
        onToggle={toggleSection}
        hasError={familyErrorCount > 0}
        errorCount={familyErrorCount}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.fatherName} *`} error={errors.fatherName}>
            <input name="fatherName" value={form.fatherName} onChange={handleChange}
              placeholder="Ramesh Prajapati" className={inputClass} />
          </Field>
          <Field label={t.fatherOccupation}>
            <input name="fatherOccupation" value={form.fatherOccupation} onChange={handleChange}
              placeholder="Business / Retired" className={inputClass} />
          </Field>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.motherName} *`} error={errors.motherName}>
            <input name="motherName" value={form.motherName} onChange={handleChange}
              placeholder="Sunita Prajapati" className={inputClass} />
          </Field>
          <Field label={t.motherOccupation}>
            <input name="motherOccupation" value={form.motherOccupation} onChange={handleChange}
              placeholder="Homemaker / Teacher" className={inputClass} />
          </Field>
        </div>

        {/* Siblings Dropdown (0 to 4) */}
        <div className="space-y-3 pt-2 border-t border-border/50">
          <Field label={lang === 'gu' ? 'ભાઈ / બહેન (Siblings · Max 4)' : 'Siblings (Optional · Max 4)'}>
            <select
              value={(form.siblings || []).length}
              onChange={(e) => {
                const count = Math.min(4, Math.max(0, Number(e.target.value) || 0));
                const next = Array.from({ length: count }, (_, idx) => (
                  (form.siblings || [])[idx] || { relation: 'Brother', name: '', age: '' }
                ));
                setForm((prev) => ({ ...prev, siblings: next }));
              }}
              className={inputClass}
            >
              <option value={0}>0 (No Siblings)</option>
              <option value={1}>1 Sibling</option>
              <option value={2}>2 Siblings</option>
              <option value={3}>3 Siblings</option>
              <option value={4}>4 Siblings</option>
            </select>
          </Field>

          {(form.siblings || []).length > 0 && (
            <div className="space-y-2.5">
              {form.siblings.map((sib, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 p-3 rounded-xl border border-border/70 bg-surface/50"
                >
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Sibling {idx + 1}
                    </label>
                    <select
                      value={sib.relation || 'Brother'}
                      onChange={(e) => {
                        const updated = form.siblings.map((item, i) =>
                          i === idx ? { ...item, relation: e.target.value } : item
                        );
                        setForm((prev) => ({ ...prev, siblings: updated }));
                      }}
                      className={inputClass}
                    >
                      <option value="Brother">Brother</option>
                      <option value="Sister">Sister</option>
                    </select>
                  </div>
                  <div className="sm:col-span-6">
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Rahul Prajapati"
                      value={sib.name || ''}
                      onChange={(e) => {
                        const updated = form.siblings.map((item, i) =>
                          i === idx ? { ...item, name: e.target.value } : item
                        );
                        setForm((prev) => ({ ...prev, siblings: updated }));
                      }}
                      className={inputClass}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[11px] font-semibold text-ink-muted mb-1">
                      Age
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={99}
                      placeholder="Age"
                      value={sib.age ?? ''}
                      onChange={(e) => {
                        const updated = form.siblings.map((item, i) =>
                          i === idx ? { ...item, age: e.target.value } : item
                        );
                        setForm((prev) => ({ ...prev, siblings: updated }));
                      }}
                      className={inputClass}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </AccordionSection>

      {/* ── 4. Contact & Address Accordion ── */}
      <AccordionSection
        title={t.contactDetails}
        icon="📞"
        sectionKey="contact"
        isOpen={openSections.contact}
        onToggle={toggleSection}
        hasError={contactErrorCount > 0}
        errorCount={contactErrorCount}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.mobileNo} *`} error={errors.mobileNo}>
            <input name="mobileNo" value={form.mobileNo} onChange={handleChange}
              placeholder="9876543210" maxLength={10} className={inputClass} />
          </Field>
          <Field label={t.alternateMobileNo} error={errors.alternateMobileNo}>
            <input name="alternateMobileNo" value={form.alternateMobileNo} onChange={handleChange}
              placeholder="9876543211" maxLength={10} className={inputClass} />
          </Field>
        </div>

        <Field label={`${t.addressLine} *`} error={errors.addressLine}>
          <input name="addressLine" value={form.addressLine} onChange={handleChange}
            placeholder="123, Ring Road" className={inputClass} />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={`${t.state} *`} error={errors.state}>
            <input name="state" value={form.state} onChange={handleChange}
              placeholder="Gujarat" className={inputClass} />
          </Field>
          <Field label={`${t.city} *`} error={errors.city}>
            <input name="city" value={form.city} onChange={handleChange}
              placeholder="Ahmedabad" className={inputClass} />
          </Field>
        </div>

        <Field label={`${t.pincode} *`} error={errors.pincode}>
          <input name="pincode" value={form.pincode} onChange={handleChange}
            placeholder="380001" maxLength={6} className={inputClass} />
        </Field>
      </AccordionSection>

      {/* ── 5. Education & Profession Accordion ── */}
      <AccordionSection
        title={t.educationCareer}
        icon="🎓"
        sectionKey="education"
        isOpen={openSections.education}
        onToggle={toggleSection}
        hasError={educationErrorCount > 0}
        errorCount={educationErrorCount}
      >
        <Field label={`${t.education} *`} error={errors.education}>
          <input name="education" value={form.education} onChange={handleChange}
            placeholder={t.educationPlaceholder || "e.g. B.Com, BCA, Diploma, ITI (What you studied)"} className={inputClass} />
        </Field>

        <Field label={`${t.profession} *`} error={errors.profession}>
          <input name="profession" value={form.profession} onChange={handleChange}
            placeholder={t.professionPlaceholder || "e.g. Student, Engineer, Job, Cook, Business..."} className={inputClass} />
        </Field>

        <Field label={t.income}>
          <input name="income" value={form.income} onChange={handleChange}
            placeholder={t.incomePlaceholder || "e.g. ₹3,00,000 / 5 LPA"} className={inputClass} />
        </Field>
      </AccordionSection>

      {/* ── 6. Description & Hobbies Accordion ── */}
      <AccordionSection
        title={t.aboutMe}
        icon="📝"
        sectionKey="about"
        isOpen={openSections.about}
        onToggle={toggleSection}
        hasError={false}
        errorCount={0}
      >
        <Field label={t.description}>
          <textarea name="description" value={form.description} onChange={handleChange}
            rows={4} placeholder="Write something about yourself, your background, and family..." className={inputClass} />
        </Field>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            {lang === 'gu' ? 'શોખ અને રુચિઓ (Hobbies & Interests)' : 'Hobbies & Interests'}
          </label>
          <div className="flex flex-wrap gap-1.5 mb-2.5">
            {POPULAR_HOBBIES.map((h) => {
              const currentList = form.hobbies
                ? form.hobbies.split(',').map((s) => s.trim()).filter(Boolean)
                : [];
              const isSelected = currentList.includes(h.label);
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => {
                    let updated;
                    if (isSelected) {
                      updated = currentList.filter((s) => s !== h.label);
                    } else {
                      updated = [...currentList, h.label];
                    }
                    setForm((prev) => ({ ...prev, hobbies: updated.join(', ') }));
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer border flex items-center gap-1 ${
                    isSelected
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-border dark:border-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{h.icon}</span>
                  <span>{h.label}</span>
                </button>
              );
            })}
          </div>
          <input
            name="hobbies"
            value={form.hobbies || ''}
            onChange={handleChange}
            placeholder="Watching Movies, Listening to Music, Cricket..."
            className={inputClass}
          />
        </div>
      </AccordionSection>

      {serverError && <p className="text-error text-sm pt-2">{serverError}</p>}

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 rounded-xl bg-primary text-white font-bold text-sm
                   hover:bg-primary-light transition disabled:opacity-60
                   flex items-center justify-center gap-2 cursor-pointer shadow-lg mt-4"
      >
        {loading && <Spinner />}
        {loading ? 'Saving...' : submitLabel}
      </button>
    </form>
  );
};

/** Reusable Collapsible Accordion Section */
const AccordionSection = ({ title, icon, sectionKey, isOpen, onToggle, hasError, errorCount, children }) => (
  <div
    id={`section-${sectionKey}`}
    className={`border rounded-2xl overflow-hidden transition-all duration-200 shadow-sm ${
    hasError
      ? 'border-red-400 dark:border-red-500/80 bg-red-50/20 dark:bg-red-950/10'
      : 'border-border dark:border-gray-700 bg-white dark:bg-card-dark'
  }`}>
    <button
      type="button"
      onClick={() => onToggle(sectionKey)}
      className="w-full px-5 py-4 flex items-center justify-between font-semibold text-sm text-gray-800 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800/60 transition cursor-pointer select-none"
    >
      <div className="flex items-center gap-2.5">
        <span className="text-lg leading-none">{icon}</span>
        <span className="font-bold text-gray-900 dark:text-gray-100">{title}</span>
        {hasError && (
          <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[11px] font-bold animate-pulse">
            {errorCount} error{errorCount > 1 ? 's' : ''}
          </span>
        )}
      </div>
      <span className={`text-gray-400 transform transition-transform duration-200 text-xs font-bold ${isOpen ? 'rotate-180' : ''}`}>
        ▼
      </span>
    </button>
    {isOpen && (
      <div className="p-4 sm:p-5 border-t border-border dark:border-gray-700/60 space-y-4 bg-gray-50/50 dark:bg-gray-900/30">
        {children}
      </div>
    )}
  </div>
);

/** Label + input + inline error wrapper */
const Field = ({ label, error, children }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
      {label}
    </label>
    {children}
    {error && <p className="text-error text-xs mt-1">{error}</p>}
  </div>
);

export default ProfileForm;
