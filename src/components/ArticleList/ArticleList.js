import React from 'react';

import usePages from '../../hooks/usePages';

import ArticleCard from './ArticleCard';
import { StyledArticleList } from './ArticleList.styled';

const ArticleList = () => {
  const { loading, error, data } = usePages();

  return loading ? (
    <div>Loading...</div>
  ) : error ? (
    <span>{error.message}</span>
  ) : (
    <StyledArticleList>
      {data?.map((article) => (
        <ArticleCard key={article.uid} article={article} />
      ))}
    </StyledArticleList>
  );
};

export default ArticleList;
