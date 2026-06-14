import { useSearchParams } from 'react-router-dom';

const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const sorting = searchParams.get('sorting') || 'date-desc';
  const pagination = searchParams.get('pagination') || 3;
  const tags = searchParams.getAll('tags');

  const setSorting = (value) => {
    setSearchParams((prev) => {
      prev.set('sorting', value);
      return prev;
    });
  };

  const setPagination = (value) => {
    setSearchParams((prev) => {
      prev.set('pagination', Number(value));
      return prev;
    });
  };

  const setTags = (value) => {
    setSearchParams((prev) => {
      prev.delete('tags');
      value.foreach((tag) => prev.append('tags', tag));
      return prev;
    });
  };

  const sorters = {
    'date-desc': (a, b) =>
      new Date(b.data.timestamp) - new Date(a.data.timestamp),
    'date-asc': (a, b) =>
      new Date(a.data.timestamp) - new Date(b.data.timestamp),
    'title-asc': (a, b) =>
      a.data.title[0].text.localeCompare(b.data.title[0].text),
  };

  const sortData = (data, sorter) => {
    return data.sort(sorters[sorter]);
  };

  const filterData = (data) => {
    if (tags.length === 0) return data;
    return data.filter((el) =>
      el.data.categorytags.some((ct) => tags.includes(ct.category?.data?.name))
    );
  };

  return {
    pagination,
    setPagination,
    sorting,
    setSorting,
    tags,
    setTags,
    sortData,
    filterData,
  };
};

export default useFilters;
