import React from 'react';
import './Toast.css';

const Toast = ({ message, type = 'info' }) => {
    const getIcon = () => {
        switch (type) {
            case 'success':
                return '✅';
            case 'error':
                return '❌';
            case 'warning':
                return '⚠️';
            default:
                return 'ℹ️';
        }
    };

    const getEmoji = () => {
        switch (type) {
            case 'success':
                return '🎉';
            case 'error':
                return '😞';
            case 'warning':
                return '🤔';
            default:
                return '💡';
        }
    };

    return (
        <div className={`toast toast-${type}`}>
            <div className="toast-content">
                <div className="toast-icon-container">
                    <span className="toast-icon">{getIcon()}</span>
                    <span className="toast-emoji">{getEmoji()}</span>
                </div>
                <span className="toast-message">{message}</span>
            </div>
            <div className="toast-progress"></div>
        </div>
    );
};

export default Toast;