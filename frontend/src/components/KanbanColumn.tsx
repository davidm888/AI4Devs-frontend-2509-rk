import React from 'react';
import { Droppable } from 'react-beautiful-dnd';
import CandidateCard from './CandidateCard';

interface KanbanColumnProps {
    columnId: string;
    title: string;
    candidates: Array<{
        id: number;
        fullName: string;
        averageScore: number;
    }>;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ columnId, title, candidates }) => {
    return (
        <div className="d-flex flex-column h-100" style={{ minWidth: '300px', maxWidth: '350px' }}>
            <div className="bg-light p-3 rounded shadow-sm h-100 d-flex flex-column">
                <h5 className="mb-3 text-center fw-bold text-secondary">{title}</h5>
                <Droppable droppableId={columnId}>
                    {(provided, snapshot) => (
                        <div
                            ref={provided.innerRef}
                            {...provided.droppableProps}
                            className={`flex-grow-1 p-2 rounded ${snapshot.isDraggingOver ? 'bg-white border border-primary' : ''}`}
                            style={{ minHeight: '100px', transition: 'background-color 0.2s ease' }}
                        >
                            {candidates.map((candidate, index) => (
                                <CandidateCard key={candidate.id} candidate={candidate} index={index} />
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </div>
        </div>
    );
};

export default KanbanColumn;
