import { Handle, Node, NodeProps, Position } from '@xyflow/react';

type VideoNodeData = {
  id: string;
  name: string;
  description: string;
};

type VideoNode = Node<VideoNodeData>;

export const VideoNode = ({ id, data }: NodeProps<VideoNode>) => {
  return (
    <>
      <div className='p-3 shadow-md rounded-2xl bg-white border flex flex-col gap-2'>
        <h2 className='text-lg font-bold text-center'>Video</h2>
      </div>
      <Handle
        type='target'
        position={Position.Left}
        className='w-16 bg-teal-500!'
      />
      <Handle
        type='source'
        position={Position.Right}
        className='w-16 bg-teal-500!'
      />
    </>
  );
};
