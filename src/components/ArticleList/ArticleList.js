import React from 'react';

import ArticleCard from '../ArticleCard';
import Loading from '../Loading';

import { Error } from '../../views';

import useFilters from '../../hooks/useFilters';

import { StyledArticleList } from './ArticleList.styled';

const ArticleList = ({ loading, error, data }) => {
  const { sortData, sorting, filterData } = useFilters();
  return loading ? (
    <Loading />
  ) : error ? (
    <Error error={error} />
  ) : (
    <StyledArticleList>
      {data
        ? filterData(sortData(data, sorting)).map((article) => (
            <ArticleCard key={article.uid} article={article} />
          ))
        : null}
    </StyledArticleList>
  );
};

export default ArticleList;
