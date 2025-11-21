import React from 'react';
import CreatableSelect from 'react-select/creatable';
import { OpcionesMedicas } from './datos';

const customSelectStyles = {
    control: (provided, state) => ({
        ...provided,
        borderRadius: '8px',
        minHeight: '48px',
        borderColor: state.isFocused ? '#3498DB' : '#CED4DA',
        boxShadow: state.isFocused ? '0 0 0 1px #3498DB' : 'none',
    }),

    menu: (provided) => ({
        ...provided,
        borderRadius: '8px',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.1)',
    }),

    option: (provided, state) => ({
        ...provided,
        backgroundColor: state.isSelected ? '#3498DB' : state.isHovered ? '#F0F8FF' : 'white',
        color: state.isSelected ? 'white' : '#333333',
        padding: 12,
    }),

    singleValue: (provided) => ({
        ...provided,
        fontWeight: 'bold',
        color: '#34495E',
    }),

    input: (provided) => ({
        ...provided,
        color: '#2C3E50',
    }),
};

export default () => (
    <div style={{ marginBottom: '3rem', marginTop: '2rem' }}>
        <CreatableSelect
            isClearable
            options={OpcionesMedicas}
            styles={customSelectStyles}
            placeholder="Selecciona"
        />
    </div>
);