import React, { useState, useCallback, useRef } from 'react';
import ReactFlow, {
    ReactFlowProvider,
    addEdge,
    useNodesState,
    useEdgesState,
    Controls,
    MiniMap,
    Background,
    BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';

import BlockPanel from './components/BlockPanel';
import CustomNode from './components/CustomNode';
import ContextMenu from './components/ContextMenu';
import Toast from './components/Toast';
import './App.css';

// Node types mapping
const nodeTypes = {
    blockA: CustomNode,
    blockB: CustomNode,
};

let id = 0;
const getId = () => `node_${id++}`;

function App() {
    const reactFlowWrapper = useRef(null);
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);
    const [reactFlowInstance, setReactFlowInstance] = useState(null);
    const [contextMenu, setContextMenu] = useState(null);
    const [toast, setToast] = useState(null);

    // Connection validation - only Block A → Block B allowed
    const onConnect = useCallback(
        (params) => {
            const sourceNode = nodes.find(node => node.id === params.source);
            const targetNode = nodes.find(node => node.id === params.target);

            if (sourceNode?.type === 'blockA' && targetNode?.type === 'blockB') {
                setEdges((eds) => addEdge({
                    ...params,
                    type: 'smoothstep',
                    animated: true,
                    style: {
                        stroke: '#10b981',
                        strokeWidth: 3,
                        strokeDasharray: '5,5'
                    }
                }, eds));
                showToast('✅ Connection created successfully!', 'success');
            } else {
                showToast('❌ Invalid connection! Only Block A → Block B allowed.', 'error');
            }
        },
        [nodes, setEdges]
    );

    const onDragOver = useCallback((event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = 'move';
    }, []);

    const onDrop = useCallback(
        (event) => {
            event.preventDefault();

            if (!reactFlowInstance || !reactFlowWrapper.current) return;

            const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
            const blockData = event.dataTransfer.getData('application/reactflow');

            if (!blockData) return;

            const block = JSON.parse(blockData);
            const position = reactFlowInstance.project({
                x: event.clientX - reactFlowBounds.left,
                y: event.clientY - reactFlowBounds.top,
            });

            const nodeId = getId();
            const newNode = {
                id: nodeId,
                type: block.type,
                position,
                data: {
                    label: block.label,
                    blockType: block.type,
                    nodeId: nodeId,
                    onContextMenu: handleNodeContextMenu
                },
            };

            setNodes((nds) => nds.concat(newNode));
            showToast(`🎉 ${block.label} added to canvas!`, 'success');
        },
        [reactFlowInstance, setNodes]
    );

    const handleNodeContextMenu = useCallback((event, nodeId) => {
        event.preventDefault();
        setContextMenu({
            id: nodeId,
            top: event.clientY,
            left: event.clientX,
        });
    }, []);

    const onPaneClick = useCallback(() => {
        setContextMenu(null);
    }, []);

    const showToast = (message, type) => {
        setToast({ message, type });
        setTimeout(() => setToast(null), 3000);
    };

    const deleteNode = useCallback((nodeId) => {
        setNodes((nds) => nds.filter((node) => node.id !== nodeId));
        setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId));
        setContextMenu(null);
        showToast('🗑️ Node deleted successfully!', 'success');
    }, [setNodes, setEdges]);

    return (
        <div className="app">
            <ReactFlowProvider>
                <div className="main-content">
                    <div className="canvas-container" ref={reactFlowWrapper}>
                        <ReactFlow
                            nodes={nodes}
                            edges={edges}
                            onNodesChange={onNodesChange}
                            onEdgesChange={onEdgesChange}
                            onConnect={onConnect}
                            onInit={setReactFlowInstance}
                            onDrop={onDrop}
                            onDragOver={onDragOver}
                            onPaneClick={onPaneClick}
                            nodeTypes={nodeTypes}
                            fitView
                            className="react-flow"
                            connectionLineStyle={{ stroke: '#10b981', strokeWidth: 2 }}
                            connectionLineType="smoothstep"
                        >
                            <Controls className="controls" />
                            <MiniMap
                                className="minimap"
                                nodeColor={(node) => {
                                    return node.type === 'blockA' ? '#3b82f6' : '#10b981';
                                }}
                                maskColor="rgba(255, 255, 255, 0.2)"
                            />
                            <Background
                                variant={BackgroundVariant.Dots}
                                gap={20}
                                size={1}
                                color="rgba(255, 255, 255, 0.4)"
                            />
                        </ReactFlow>
                    </div>
                    <BlockPanel />
                </div>

                {contextMenu && (
                    <ContextMenu
                        {...contextMenu}
                        onDelete={() => deleteNode(contextMenu.id)}
                        onClose={() => setContextMenu(null)}
                    />
                )}

                {toast && <Toast message={toast.message} type={toast.type} />}
            </ReactFlowProvider>
        </div>
    );
}

export default App;