import React from 'react';
import { Handle, Position } from 'reactflow';
import './CustomNode.css';

const CustomNode = ({ data, selected }) => {
    const isBlockA = data.blockType === 'blockA';

    const handleContextMenu = (event) => {
        event.preventDefault();
        if (data.onContextMenu) {
            data.onContextMenu(event, data.nodeId);
        }
    };

    return (
        <div
            className={`custom-node ${isBlockA ? 'block-a' : 'block-b'} ${selected ? 'selected' : ''}`}
            onContextMenu={handleContextMenu}
        >
            {/* Handles - Block A only has source (right), Block B only has target (left) */}
            {isBlockA && (
                <Handle
                    type="source"
                    position={Position.Right}
                    className="handle handle-source"
                    isConnectable={true}
                />
            )}

            {!isBlockA && (
                <Handle
                    type="target"
                    position={Position.Left}
                    className="handle handle-target"
                    isConnectable={true}
                />
            )}

            {/* Node Content */}
            <div className="node-header">
                <div className="node-icon">
                    {isBlockA ? '🟦' : '🟩'}
                </div>
                <div className="node-info">
                    <div className="node-title">{data.label}</div>
                    <div className="node-subtitle">
                        {isBlockA ? 'Source' : 'Target'}
                    </div>
                </div>
            </div>

            <div className="node-body">
                <div className="node-status">
                    <div className="status-indicator"></div>
                    <span>Ready</span>
                </div>
            </div>

            {/* Glow effect for selection */}
            {selected && <div className="selection-glow"></div>}

            {/* Sparkle animation */}
            <div className="sparkles">
                <div className="sparkle sparkle-1">✨</div>
                <div className="sparkle sparkle-2">⭐</div>
                <div className="sparkle sparkle-3">💫</div>
            </div>
        </div>
    );
};

export default CustomNode;