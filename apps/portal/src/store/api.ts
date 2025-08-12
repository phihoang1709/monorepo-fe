import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),
  tagTypes: ['Post', 'Page'],
  endpoints: (builder) => ({
    getPosts: builder.query<any[], void>({
      query: () => 'posts',
      providesTags: ['Post'],
    }),
    getPost: builder.query<any, string>({
      query: (id) => `posts/${id}`,
      providesTags: ['Post'],
    }),
    getPages: builder.query<any[], void>({
      query: () => 'pages',
      providesTags: ['Page'],
    }),
    getPage: builder.query<any, string>({
      query: (slug) => `pages/${slug}`,
      providesTags: ['Page'],
    }),
    createContact: builder.mutation<any, any>({
      query: (contactData) => ({
        url: 'contact',
        method: 'POST',
        body: contactData,
      }),
    }),
    subscribe: builder.mutation<any, { email: string }>({
      query: (data) => ({
        url: 'subscribe',
        method: 'POST',
        body: data,
      }),
    }),
  }),
});

export const {
  useGetPostsQuery,
  useGetPostQuery,
  useGetPagesQuery,
  useGetPageQuery,
  useCreateContactMutation,
  useSubscribeMutation,
} = api;
