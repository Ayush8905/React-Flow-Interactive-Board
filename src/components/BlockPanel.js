import React from 'react';
import blocksData from '../data/blocks.json';
import './BlockPanel.css';

const BlockPanel = () => {
    const onDragStart = (event, block) => {
        event.dataTransfer.setData('application/reactflow', JSON.stringify(block));
        event.dataTransfer.effectAllowed = 'move';
    };

    return (
        <div className="block-panel">
            <div className="panel-header">
                <div className="header-icon">🎯</div>
                <h2>Block Library</h2>
                <p>Drag blocks to create your flow</p>
            </div>

            <div className="blocks-container">
                {blocksData.map((block) => (
                    <div
                        key={block.id}
                        className={`draggable-block ${block.type}`}
                        draggable
                        onDragStart={(event) => onDragStart(event, block)}
                        title={`Drag ${block.label} to canvas`}
                    >
                        <div className="block-icon">
                            {block.type === 'blockA' ? '🟦' : '🟩'}
                        </div>
                        <div className="block-content">
                            <h3>{block.label}</h3>
                            <p>{block.type === 'blockA' ? 'Source Block' : 'Target Block'}</p>
                        </div>
                        <div className="drag-indicator">⋮⋮</div>
                    </div>
                ))}
            </div>

            <div className="panel-footer">
                <div className="connection-rules">
                    <h4>🔗 Connection Rules</h4>
                    <div className="rules-list">
                        <div className="rule valid">
                            <span className="rule-icon">✅</span>
                            <span>Block A → Block B</span>
                        </div>
                        <div className="rule invalid">
                            <span className="rule-icon">❌</span>
                            <span>Block B → Block A</span>
                        </div>
                        <div className="rule invalid">
                            <span className="rule-icon">❌</span>
                            <span>Block A → Block A</span>
                        </div>
                        <div className="rule invalid">
                            <span className="rule-icon">❌</span>
                            <span>Block B → Block B</span>
                        </div>
                    </div>
                </div>

                <div className="instructions">
                    <h4>💡 Instructions</h4>
                    <ul>
                        <li>Drag blocks to canvas</li>
                        <li>Connect Block A to Block B</li>
                        <li>Right-click nodes for menu</li>
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default BlockPanel;