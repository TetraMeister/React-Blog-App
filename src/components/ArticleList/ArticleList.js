import React from 'react';

import ArticleCard from '../ArticleCard';
import Loading from '../Loading';

import { Error } from '../../views';

import { StyledArticleList } from './ArticleList.styled';

const ArticleList = ({ loading, error, data }) => {
  return loading ? (
    <Loading />
  ) : error ? (
    <Error error={error} />
  ) : (
    <StyledArticleList>
      {data
        ? data.map((article) => (
            <ArticleCard key={article.uid} article={article} />
          ))
        : null}
    </StyledArticleList>
  );
};

export default ArticleList;
