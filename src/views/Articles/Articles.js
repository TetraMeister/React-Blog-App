import React from 'react';

import { StyledArticles } from './Articles.styled';

import ArticleList from '../../components/ArticleList';
import Filters from '../../components/Filters';

import usePages from '../../hooks/usePages';

import withPagination from '../../hoc/withPagination';

const PaginatedArticleList = withPagination(ArticleList);

const Articles = () => {
  const { loading, error, data } = usePages();
  return (
    <StyledArticles>
      <Filters />
      <PaginatedArticleList data={data} loading={loading} error={error} />
    </StyledArticles>
  );
};

export default Articles;
