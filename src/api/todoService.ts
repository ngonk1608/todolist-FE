import axiosClient from './axiosClient';

export interface Todo {
  _id: string;
  task: string;
  tags: string[];
  status: string;
}

export const getTodoList = async () => {
  // API mode
  const response = await axiosClient.get(`/todos`);
  return response?.data;
}

export const getTodoById = async (id: string) => {
  // API mode
  const response = await axiosClient.get(`/todos/${id}`);
  return response?.data;
}

export const createTodo = async (data: any) => {
  // API mode
  const response = await axiosClient.post(`/todos`, data);
  return response?.data;
}

export const deleteTodo = async (id: string) => {
  // API mode
  const response = await axiosClient.delete(`/todos/${id}`);
  return response?.data;
}

export const updateTodo = async (id: string, data: any) => {
  // API mode
  const response = await axiosClient.put(`/todos/${id}`, data);
  return response?.data;
}