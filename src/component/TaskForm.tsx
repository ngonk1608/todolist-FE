import { Button, Form, Input, notification, Select } from 'antd';
import React, { useEffect } from 'react'
import { createTodo, getTodoById, updateTodo } from '../api/todoService';
import { useMutation, useQuery } from '@tanstack/react-query';

interface TaskFormProps {
  refetchTodo: () => void;
  notify: any;
  currentId: string;
  setCurrentId: (id: string) => void;
}

const options = [
  { value: 'todo', label: 'todo' },
  { value: 'doing', label: 'doing' },
  { value: 'done', label: 'done' },
];

const tags = ['Reactjs', 'Node', 'Angular', 'Vuejs', 'Javascript', 'Typescript', 'HTML', 'CSS', 'MongoDB', 'SQL'];

const TaskForm = ({ refetchTodo, notify, currentId, setCurrentId }: TaskFormProps) => {
  const [form] = Form.useForm();
  const [currentTags, setCurrentTags] = React.useState<string[]>([]);
  const createTodoMutation = useMutation({
    mutationFn: (data: any) => createTodo(data),
    onSuccess: () => {
      notify.success({
        message: 'Todo created successfully',
      });
      form.resetFields();
      setCurrentTags([]);
      setCurrentId('');
      refetchTodo();
    },
    onError: (error: any) => {
      notify.error({
        message: error.response?.data?.message || 'Error creating todo'
      });
      console.error('Error creating todo:', error.response?.data?.message);
    }
  });

  const updateTodoMutation = useMutation({
    mutationFn: ({ id, data }: { id: string, data: any }) => updateTodo(id, data),
    onSuccess: () => {
      notify.success({
        message: 'Todo updated successfully',
      });
      form.resetFields();
      setCurrentTags([]);
      setCurrentId('');
      refetchTodo();
    },
    onError: (error: any) => {
      notify.error({
        message: error.response?.data?.message || 'Error updating todo'
      });
      console.error('Error updating todo:', error.response?.data?.message);
    }
  });

  const { data: dataDetail, refetch: refetchDetail } = useQuery({
    queryKey: ['todo', currentId],
    queryFn: () => getTodoById(currentId),
    enabled: currentId !== '',
  });

  const onFinish = (values: any) => {
    if (currentId !== '') {
      updateTodoMutation.mutate({ id: currentId, data: values });
    } else {
      createTodoMutation.mutate(values);
    }
  }
  useEffect(() => {
    if (currentId !== '' && dataDetail) {
      form.setFieldsValue({ task: dataDetail.task, status: dataDetail.status, tags: dataDetail.tags });
      setCurrentTags(dataDetail.tags);
    } else {
      form.resetFields();
      setCurrentTags([]);
    }
  }, [currentId, dataDetail, form]);

  return (
    <div >
      <p className='text-[20px] text-center' >{currentId ? 'Update Task' : 'Create task'}</p>
      <div
        className='flex justify-center items-center py-5'>
        <Form layout='vertical' className='w-1/2' form={form} onFinish={onFinish}>
          <Form.Item name='task' label='Task name' rules={[{ required: true, message: 'Please input task name!' }]}>
            <Input />
          </Form.Item>
          <div>
            <p className='mb-2'>Tags</p>
            <Form.Item name='tags' rules={[{ required: true, message: 'Please select at least one tag!' }]}>
              {tags.map((tag: string) => (
                <span
                  className={` border  rounded-md px-2 py-1 mr-2 cursor-pointer
               ${currentTags.includes(tag) ? 'bg-orange-600 border-[#FCFCFC]' : 'bg-white border-gray-800'}`}
                  onClick={() => {
                    if (currentTags.includes(tag)) {
                      form.setFieldsValue({
                        tags: currentTags.filter((t) => t !== tag),
                      });
                      setCurrentTags(currentTags.filter((t) => t !== tag));
                    } else {
                      form.setFieldsValue({
                        tags: [...currentTags, tag],
                      });
                      setCurrentTags([...currentTags, tag]);
                    }
                  }}
                >
                  {tag}
                </span>
              ))}
            </Form.Item>

          </div>
          <Form.Item name='status' label='Status'>
            <Select options={options} />
          </Form.Item>
          <div className='grid grid-cols-2 gap-4'>
            <Button className='w-full' type='primary' htmlType='submit'>Submit</Button>
            <Button className='w-full' onClick={() => {
              form.resetFields();
              setCurrentTags([]);
              setCurrentId('');
            }}>Reset</Button>
          </div>
        </Form>
      </div>

    </div>
  )
}

export default TaskForm
