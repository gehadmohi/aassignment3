/*PART "1"*/
// Q1
// const fs = require("fs");

// const readStream = fs.createReadStream("big.txt", {
//   encoding: "utf-8",
//   highWaterMark: 1024
// });

// readStream.on("data", (chunk) => {
//   console.log("Chunk:", chunk);
// });
//  Q2
// const fs = require("fs");

// const readStream = fs.createReadStream("source.txt", {
//   encoding: "utf-8"
// });

// const writeStream = fs.createWriteStream("dest.txt");

// readStream.pipe(writeStream);
// Q3
// const fs = require("fs");
// const zlib = require("zlib");

// const readStream = fs.createReadStream("data.txt");
// const gzip = zlib.createGzip();
// const writeStream = fs.createWriteStream("data.txt.gz");

// readStream.pipe(gzip).pipe(writeStream);



/*PART "3"*/
// Q1-
// Node.js Single-threaded  يعني شغالة في خيط واحد.

// لما يجي حدث (مثل قراءة ملف أو طلب HTTP) الـ Event Loop يراقب الـ Call Stack وEvent Queue ويشغّل الكود لما يكون جاهز.

// ده اللي بيخلي Node.js سريع حتى مع العمليات الكبيره.
// Q2-
// Node.js نفسه JavaScript، لكنه ما يعرفش يعمل IO مباشر.

// Libuv تعمل Event Loop وتدير Thread Pool لتشغيل العمليات الكبيره بدون ما توقف الكود.
// Q3-
// يوضع callback في Event Queue.

// Event Loop يراقب الـ Call Stack، لما يكون فاضي يشغّل الـ callback.

// العمليات الكبيره زي قراءة الملفات أو الشبكة تروح لـ Thread Pool عشان تتنفذ في الخلفية.
// Q4-
// Call Stack	مكان تنفيذ الأكواد حالياً (مثل stack في أي لغة)
// Event Queue	قائمة بالـ callbacks الجاهزة للتنفيذ
// Event Loop	يراقب Call Stack وEvent Queue، يشغل أي callback لما يكون Stack فاضي
// Q5-
// Thread Pool = مجموعة خيوط (Threads) في الخلفية لتشغيل عمليات IO أو ثقيلة.

// الحجم الافتراضي = 4 Threads.

// يمكن تغييره بكتابة
// Q6-
// Blocking Code: الكود اللي بيوقف التنفيذ لحد ما يخلص (مثل fs.readFileSync)
// Non-Blocking Code: الكود اللي ما يوقفش البرنامج ويستدعي callback لما يخلص (مثل fs.readFile)