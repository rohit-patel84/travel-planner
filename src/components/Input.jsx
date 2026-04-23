import { useState, useRef, useEffect } from 'react';
import styles from './Input.module.css';

export const Input = ({
  label,
  placeholder,
  value,
  onChange,
  onBlur,
  error,
  icon: Icon,
  suggestions = [],
  onSuggestionSelect,
  isLoading = false,
  ...props
}) => {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  const suggestionsRef = useRef(null);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target) &&
        !inputRef.current?.contains(e.target)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (suggestion) => {
    onSuggestionSelect?.(suggestion);
    setShowSuggestions(false);
  };

  return (
    <div className={styles.container}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.inputWrapper}>
        {Icon && <Icon className={styles.icon} size={20} />}
        <input
          ref={inputRef}
          className={`${styles.input} ${error ? styles.error : ''}`}
          placeholder={placeholder}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            setShowSuggestions(true);
          }}
          onBlur={onBlur}
          onFocus={() => value && suggestions.length > 0 && setShowSuggestions(true)}
          {...props}
        />
        {isLoading && <div className={styles.spinner} />}
      </div>

      {error && <span className={styles.errorText}>{error}</span>}

      {showSuggestions && suggestions.length > 0 && (
        <ul className={styles.suggestions} ref={suggestionsRef}>
          {suggestions.map((suggestion, idx) => (
            <li
              key={idx}
              className={styles.suggestionItem}
              onClick={() => handleSelect(suggestion)}
            >
              {typeof suggestion === 'string' ? suggestion : suggestion.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
