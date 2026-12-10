/** YouTube video id from a youtu.be / shorts / watch?v= url; undefined for other hosts. */
export const ytId = (url: string) => url.match(/(?:youtu\.be\/|shorts\/|v=)([\w-]{11})/)?.[1];
