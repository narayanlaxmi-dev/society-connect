// Validation utility functions for the Society Management App

export const validationRules = {
  // Email validation
  email: {
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Please enter a valid email address"
  },
  
  // Password validation
  password: {
    minLength: 6,
    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    message: "Password must be at least 6 characters with uppercase, lowercase, and number"
  },
  
  // Phone number validation
  phone: {
    pattern: /^[0-9]{10}$/,
    message: "Phone number must be 10 digits"
  },
  
  // Flat number validation
  flatNumber: {
    pattern: /^[A-Z][0-9]{3}$/,
    message: "Flat number must be in format A001, B002, etc."
  },
  
  // Block validation
  block: {
    pattern: /^[A-Z]$/,
    message: "Block must be a single letter"
  },
  
  // Amount validation
  amount: {
    min: 0.01,
    max: 999999.99,
    message: "Amount must be between 0.01 and 999,999.99"
  },
  
  // Month validation
  month: {
    pattern: /^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/,
    message: "Month must be in format 'Month YYYY'"
  }
};

// Validation functions
export const validators = {
  // Required field validation
  required: (value, fieldName = "This field") => {
    if (!value || (typeof value === 'string' && value.trim() === '')) {
      return `${fieldName} is required`;
    }
    return null;
  },
  
  // Email validation
  email: (value) => {
    if (!value) return null;
    if (!validationRules.email.pattern.test(value)) {
      return validationRules.email.message;
    }
    return null;
  },
  
  // Password validation
  password: (value) => {
    if (!value) return null;
    if (value.length < validationRules.password.minLength) {
      return `Password must be at least ${validationRules.password.minLength} characters`;
    }
    if (!validationRules.password.pattern.test(value)) {
      return validationRules.password.message;
    }
    return null;
  },
  
  // Phone validation
  phone: (value) => {
    if (!value) return null;
    if (!validationRules.phone.pattern.test(value)) {
      return validationRules.phone.message;
    }
    return null;
  },
  
  // Flat number validation
  flatNumber: (value) => {
    if (!value) return null;
    if (!validationRules.flatNumber.pattern.test(value)) {
      return validationRules.flatNumber.message;
    }
    return null;
  },
  
  // Block validation
  block: (value) => {
    if (!value) return null;
    if (!validationRules.block.pattern.test(value)) {
      return validationRules.block.message;
    }
    return null;
  },
  
  // Number range validation
  numberRange: (value, min, max, fieldName = "Value") => {
    if (!value) return null;
    const num = parseFloat(value);
    if (isNaN(num)) {
      return `${fieldName} must be a valid number`;
    }
    if (num < min || num > max) {
      return `${fieldName} must be between ${min} and ${max}`;
    }
    return null;
  },
  
  // Amount validation
  amount: (value) => {
    return validators.numberRange(value, validationRules.amount.min, validationRules.amount.max, "Amount");
  },
  
  // Floor validation
  floor: (value) => {
    return validators.numberRange(value, 1, 50, "Floor");
  },
  
  // Residents validation
  residents: (value) => {
    return validators.numberRange(value, 1, 10, "Number of residents");
  },
  
  // Month validation
  month: (value) => {
    if (!value) return null;
    if (!validationRules.month.pattern.test(value)) {
      return validationRules.month.message;
    }
    return null;
  },
  
  // Date validation
  date: (value, fieldName = "Date") => {
    if (!value) return null;
    const date = new Date(value);
    if (isNaN(date.getTime())) {
      return `${fieldName} must be a valid date`;
    }
    return null;
  },
  
  // Future date validation
  futureDate: (value, fieldName = "Date") => {
    const dateError = validators.date(value, fieldName);
    if (dateError) return dateError;
    
    const date = new Date(value);
    const now = new Date();
    if (date <= now) {
      return `${fieldName} must be in the future`;
    }
    return null;
  },
  
  // String length validation
  stringLength: (value, min, max, fieldName = "Text") => {
    if (!value) return null;
    if (value.length < min || value.length > max) {
      return `${fieldName} must be between ${min} and ${max} characters`;
    }
    return null;
  },
  
  // Transaction ID validation
  transactionId: (value) => {
    if (!value) return null;
    if (value.length < 5 || value.length > 100) {
      return "Transaction ID must be between 5 and 100 characters";
    }
    return null;
  }
};

// Form validation function
export const validateForm = (data, rules) => {
  const errors = {};
  
  Object.keys(rules).forEach(field => {
    const fieldRules = rules[field];
    const value = data[field];
    
    // Check each rule for the field
    fieldRules.forEach(rule => {
      const error = rule(value, field);
      if (error && !errors[field]) {
        errors[field] = error;
      }
    });
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Specific form validation schemas
export const validationSchemas = {
  // User registration/update
  user: {
    name: [validators.required, (value) => validators.stringLength(value, 2, 50, "Name")],
    email: [validators.required, validators.email],
    password: [validators.required, validators.password],
    phone: [validators.phone],
    role: [validators.required]
  },
  
  // Flat creation/update
  flat: {
    number: [validators.required, validators.flatNumber],
    block: [validators.required, validators.block],
    floor: [validators.required, validators.floor],
    residents: [validators.required, validators.residents]
  },
  
  // Maintenance bill creation/update
  maintenanceBill: {
    amount: [validators.required, validators.amount],
    month: [validators.required, validators.month],
    dueDate: [validators.required, validators.futureDate],
    description: [(value) => validators.stringLength(value, 0, 500, "Description")]
  },
  
  // Payment processing
  payment: {
    payment_mode: [validators.required],
    transaction_id: [validators.required, validators.transactionId]
  },
  
  // Complaint creation
  complaint: {
    title: [validators.required, (value) => validators.stringLength(value, 5, 200, "Title")],
    description: [validators.required, (value) => validators.stringLength(value, 10, 1000, "Description")],
    category: [validators.required]
  },
  
  // Notice creation
  notice: {
    title: [validators.required, (value) => validators.stringLength(value, 5, 200, "Title")],
    content: [validators.required, (value) => validators.stringLength(value, 10, 2000, "Content")],
    priority: [validators.required]
  }
};

// Real-time validation hook
export const useValidation = (initialData = {}, schema = {}) => {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const validate = useCallback(() => {
    const result = validateForm(data, schema);
    setErrors(result.errors);
    return result.isValid;
  }, [data, schema]);
  
  const handleChange = useCallback((field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  }, [errors]);
  
  const handleBlur = useCallback((field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    // Validate field on blur
    if (schema[field]) {
      const fieldRules = schema[field];
      for (const rule of fieldRules) {
        const error = rule(data[field], field);
        if (error) {
          setErrors(prev => ({ ...prev, [field]: error }));
          break;
        }
      }
    }
  }, [data, schema]);
  
  const isValid = useMemo(() => {
    return validateForm(data, schema).isValid;
  }, [data, schema]);
  
  return {
    data,
    errors,
    touched,
    isValid,
    handleChange,
    handleBlur,
    validate,
    setData,
    setErrors
  };
};

// Export default for convenience
export default {
  validators,
  validationRules,
  validateForm,
  validationSchemas,
  useValidation
};
