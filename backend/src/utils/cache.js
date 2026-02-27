import NodeCache from "node-cache";

// stdTTL: thời gian sống (giây)
// checkperiod: dọn cache định kỳ
const cache = new NodeCache({
  stdTTL: 60,        // cache 60s
  checkperiod: 120, // dọn mỗi 2 phút
});

export default cache;