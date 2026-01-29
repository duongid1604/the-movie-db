import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { COLORS } from '../constants/config';

interface DropdownOption {
  label: string;
  value: string;
}

interface DropdownProps {
  options: DropdownOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder?: string;
}

export const Dropdown: React.FC<DropdownProps> = ({
  options,
  selectedValue,
  onSelect,
  placeholder = 'Select an option',
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = options.find(opt => opt.value === selectedValue);

  const handleSelect = (value: string) => {
    onSelect(value);
    setIsOpen(false);
  };

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.selector, isOpen && styles.selectorOpen]}
        onPress={toggleDropdown}
        activeOpacity={0.7}>
        <Text style={styles.selectorText}>
          {selectedOption?.label || placeholder}
        </Text>
        <Text style={[styles.arrow, isOpen && styles.arrowOpen]}>▼</Text>
      </TouchableOpacity>

      {isOpen && (
        <>
          <TouchableWithoutFeedback onPress={() => setIsOpen(false)}>
            <View style={styles.backdrop} />
          </TouchableWithoutFeedback>
          <View style={styles.dropdownContainer}>
            {options.map((item, index) => (
              <TouchableOpacity
                key={item.value}
                style={[
                  styles.option,
                  item.value === selectedValue && styles.selectedOption,
                  index === 0 && styles.optionFirst,
                  index === options.length - 1 && styles.optionLast,
                ]}
                onPress={() => handleSelect(item.value)}
                activeOpacity={0.7}>
                <Text
                  style={[
                    styles.optionText,
                    item.value === selectedValue && styles.selectedOptionText,
                  ]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
    zIndex: 1000,
  },
  selector: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  selectorOpen: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderBottomWidth: 0,
  },
  selectorText: {
    fontSize: 16,
    color: COLORS.TEXT_PRIMARY,
    fontWeight: '600',
  },
  arrow: {
    fontSize: 14,
    color: COLORS.TEXT_PRIMARY,
  },
  arrowOpen: {
    transform: [{ rotate: '180deg' }],
  },
  backdrop: {
    position: 'absolute',
    top: 0,
    left: -1000,
    right: -1000,
    bottom: -1000,
    zIndex: -1,
  },
  dropdownContainer: {
    backgroundColor: COLORS.BACKGROUND,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: COLORS.BORDER,
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
    overflow: 'hidden',
    shadowColor: COLORS.TEXT_PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    backgroundColor: COLORS.CARD_BACKGROUND,
  },
  optionFirst: {
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
  },
  optionLast: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  selectedOption: {
    backgroundColor: COLORS.SECONDARY,
  },
  optionText: {
    fontSize: 16,
    color: COLORS.TEXT_PRIMARY,
  },
  selectedOptionText: {
    color: COLORS.TEXT_LIGHT,
    fontWeight: '600',
  },
});
