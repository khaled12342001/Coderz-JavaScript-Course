function createPlaylist(durations, maxDuration = 20) {
  // هون اول خطا بنص المسالة مزكور انو نحافظ عالمصفوفة الاصلية ب ساستخدام هالطريقة رح ياثر عالمنصفوفة الاصلية لذلك سنستخدم ... لاخذ نسخة حتى ما تتاثر المصفوفة الاصلية
  const sorted = [...durations];
  // هون تاني  خطا انو نحن عم ترتب المصفوفة من دون شرط الترتيب فهون رح تعتبر عناصر المصفوفة ك نصوص فرح يطلع التريب خاطئ
  sorted.sort((a, b) => a - b);
  // هون بالشرط حسب النص اكبر او تساوي القيمة المدخلة وليس اكبر تماما
  const selected = sorted.filter((duration) => duration <= maxDuration);
  // هون الخطا التالت نحن استخدمنا Arrow Functions لكن مع اقواس لذلك يجب استخدام return والا مارح ترجعلي اي شي او ممكن شيل الاقواس وبتشتغل بشكل نظامي
  const totalMinutes = selected.reduce(
    (total, duration) => total + duration,
    0,
  );

  return { selected, totalMinutes };
}
const durations = [12, 4, 20, 9, 25, 4];
console.log(createPlaylist(durations));
console.log(durations);

console.log(createPlaylist([10, 2, 5, 30], 10));
console.log(createPlaylist([25, 30, 40], 20));
console.log(createPlaylist([8, 8, 8], 8));
console.log([]);
console.log(createPlaylist([100, 5, 20, 3]));
