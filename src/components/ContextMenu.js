import React, { useEffect, useRef } from 'react';
import './ContextMenu.css';

const ContextMenu = ({ id, top, left, onDelete, onClose }) => {
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                onClose();
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, [onClose]);

    return (
        <div
            ref={menuRef}
            className="context-menu"
            style={{
                top: `${top}px`,
                left: `${left}px`,
            }}
        >
            <div className="context-menu-header">
                <div className="menu-icon">👋</div>
                <div className="menu-content">
                    <span className="menu-title">Hello World</span>
                    <span className="menu-subtitle">Node Context Menu</span>
                </div>
            </div>

            <div className="context-menu-divider"></div>

            <div className="context-menu-items">
                <button
                    className="context-menu-item info"
                    onClick={() => {
                        alert(`🎯 Node Information\n\nNode ID: ${id}\nType: Custom Node\nStatus: Active\n\nThis is a beautiful interactive node!`);
                    }}
                >
                    <span className="item-icon">ℹ️</span>
                    <div className="item-content">
                        <span className="item-title">Node Info</span>
                        <span className="item-desc">View details</span>
                    </div>
                </button>

                <button
                    className="context-menu-item duplicate"
                    onClick={() => {
                        alert('🚀 Duplicate Feature\n\nThis feature is coming soon!\nStay tuned for updates.');
                    }}
                >
                    <span className="item-icon">📋</span>
                    <div className="item-content">
                        <span className="item-title">Duplicate</span>
                        <span className="item-desc">Clone this node</span>
                    </div>
                </button>

                <div className="context-menu-divider"></div>

                <button
                    className="context-menu-item delete"
                    onClick={onDelete}
                >
                    <span className="item-icon">🗑️</span>
                    <div className="item-content">
                        <span className="item-title">Delete Node</span>
                        <span className="item-desc">Remove permanently</span>
                    </div>
                </button>
            </div>

            <div className="context-menu-footer">
                <span>Right-click menu • Press ESC to close</span>
            </div>
        </div>
    );
};

export default ContextMenu;