    const now = new Date();
    const month = now.getMonth();
    const day = now.getDate();
    const urlParams = new URLSearchParams(location.search);
   
   export default (month === 0 && day === 31) || urlParams.has('allpowerscombined');