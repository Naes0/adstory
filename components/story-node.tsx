import { Handle, Node, NodeProps, Position, useReactFlow } from '@xyflow/react';
import { memo, useCallback, useState } from 'react';
import { Textarea } from './ui/textarea';

type StoryNodeData = {
  id: string;
  name: string;
  description: string;
};

type StoryNode = Node<StoryNodeData>;

export const StoryNode = memo(({ id, data }: NodeProps<StoryNode>) => {
  const [description, setDescription] = useState(data.description);
  const { updateNodeData } = useReactFlow();

  const onChangeDescription = useCallback(
    (description: string) => {
      setDescription(description);
      updateNodeData(id, { description });
    },
    [id, updateNodeData]
  );

  return (
    <div className='p-3 shadow-md rounded-2xl bg-white border flex flex-col gap-2'>
      <h2 className='text-lg font-bold text-center'>{data.name}</h2>
      <div className='flex flex-col'>
        <div className='w-full h-24 bg-gray-100' />
        <div className='border-b border-gray-200 my-2'></div>
        <Textarea
          className='w-full h-full min-w-[200px]'
          placeholder='Enter your description here...'
          value={description}
          onChange={(e) => onChangeDescription(e.target.value)}
        />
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
    </div>
  );
});
