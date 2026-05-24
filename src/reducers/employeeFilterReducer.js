export const initialState = {
  search: '',
  department: '',
  sortBy: '',
  status: '',
  currentPage: 1,
};

export const employeeFilterReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SEARCH':
      return {
        ...state,
        search: action.payload,
        currentPage: 1,
      };

    case 'SET_DEPARTMENT':
      return {
        ...state,
        department: action.payload,
        currentPage: 1,
      };

    case 'SET_SORT':
      return {
        ...state,
        sortBy: action.payload,
      };

    case 'SET_STATUS':
      return {
        ...state,
        status: action.payload,
      };

    case 'SET_PAGE':
      return {
        ...state,
        currentPage: action.payload,
      };

    case 'RESET_FILTERS':
      return initialState;

    default:
      return state;
  }
};
