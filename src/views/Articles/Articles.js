import React from 'react';

import { StyledArticles } from './Articles.styled';

import ArticleList from '../../components/ArticleList';
import Filters from '../../components/Filters';

import usePages from '../../hooks/usePages';
import useFilters from '../../hooks/useFilters';

import withPagination from '../../hoc/withPagination';

const PaginatedArticleList = withPagination(ArticleList);

const Articles = () => {
  const { loading, error, data } = usePages();
  const { completeFilterData, sorting } = useFilters();

  return (
    <StyledArticles>
      <Filters />
      <PaginatedArticleList
        data={completeFilterData(data, sorting)}
        loading={loading}
        error={error}
      />
    </StyledArticles>
  );
};

export default Articles;
