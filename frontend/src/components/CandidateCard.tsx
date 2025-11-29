import React from 'react';
import { Draggable } from 'react-beautiful-dnd';
import { Card, Badge } from 'react-bootstrap';

interface CandidateCardProps {
    candidate: {
        id: number;
        fullName: string;
        averageScore: number;
    };
    index: number;
}

const CandidateCard: React.FC<CandidateCardProps> = ({ candidate, index }) => {
    return (
        <Draggable draggableId={candidate.id.toString()} index={index}>
            {(provided) => (
                <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                    className="mb-3"
                >
                    <Card className="shadow-sm">
                        <Card.Body>
                            <Card.Title className="h6">{candidate.fullName}</Card.Title>
                            <div className="d-flex justify-content-between align-items-center mt-2">
                                <small className="text-muted">Score:</small>
                                <Badge bg={candidate.averageScore >= 4 ? 'success' : candidate.averageScore >= 2.5 ? 'warning' : 'danger'}>
                                    {candidate.averageScore}
                                </Badge>
                            </div>
                        </Card.Body>
                    </Card>
                </div>
            )}
        </Draggable>
    );
};

export default CandidateCard;
