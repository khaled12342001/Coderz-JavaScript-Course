const list = document.getElementById("workshops");
const workshops = list.querySelectorAll("li");
const featured = document.getElementById("js");
const cancelled = document.getElementById("css");
const count = document.getElementById("count");
// hidden تقوم بالاخفاء فقط لكن يبقى في مكان ما وحسب نص المسالة نحن نريد حزفه بشكل كلي لذلك نستخدمremoveوليس  hidden
cancelled.remove();
// JavaScript في بداية القائمة وليس نهايتها باستخدام  حسب نص المسالة نريد اضافةappend(featured); تقوم باضافتها بالنهاية لذلك سنستخدم طريقة اخرى للاضافة كما بالشكل المطلوب
list.insertBefore(featured, list.firstElementChild);
// حسب نص المسالة نحن نريد اظهار JavaScript  list.classList. يضيف التنسيق الى جميع عناصر القائمة  فقط بالللون الاخضر وتكون مميزة عن الباقي وليس كل عناصر القائمة لذلك يجب اضافة الكلاس عليها فقط واستخدام
featured.classList.add("featured");
// نحن نريد العدد الفعلي ضمن عناصر القائمة وليس جميع العناصر بما فيهاالعناصر التي قمنا بحذفها لذلك لجلب العددالفعلي يجب الاستدعاء من خلال   children.length وليس كمامكتوب workshops.length; لان هذا يجلب جميع العناصر الموجودة في القائمة كما هي مهعرفة في ال html
count.textContent = list.children.length;
