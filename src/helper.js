
module.exports = {
  getBodyParams: (body, wantedParams) => {
    return wantedParams.reduce((acc, paramName) => {
      if (body[paramName] !== undefined) {
        return {
          ...acc,
          [paramName]: body[paramName],
        };
      }
      return acc;
    }, {});
  },
};
