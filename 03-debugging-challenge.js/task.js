function classifyPlayer(pointsText, solved, hasBonus) {
  const points = Number(pointsText);
  if (points < 0 && points > 100) return null;
  let bonus = 0;
  if (hasBonus) {
    let bonus = 5;
  }
  const total = pointsText + bonus;
  if (total >= 60 || solved >= 3) {
    return "Qualified";
  }
  if (total >= 90 && solved === 5) {
    return "Finalist";
  }
  console.log("Eliminated");
}

console.log(classifyPlayer("85", 5, true)); //"Qualified" الخرج  المتوقع حسب الكود اعلاه
console.log(classifyPlayer("0", 2, false)); //"Eliminated"  الخرج  المتوقع حسب الكود اعلاه
console.log(classifyPlayer("55", 3, false)); // "Eliminated" الخرج  المتوقع حسب الكود اعلاه
console.log(classifyPlayer("101", 5, false)); // "Qualified"  الخرج  المتوقع حسب الكود اعلاه
console.log(classifyPlayer("95", 5, false)); //"Qualified"  الخرج  المتوقع حسب الكود اعلاه

// السطر 3
//  اول خطا منطقي من غير المعقول ان عدد النقاط اصغر من الصفر
// واكبر من المئة بنفس الوقت اي استخخدام  and  خاطئ يجب استخدام or

// السطر6
//  استخدم pointsText بدلا من points وهذا خاطئ لانهع يجب تحويلها من نص الى رقم ونحن حولناها من اجل استخدامها

//السطر 8
// هنا bonus تم تعريفها قبل الشرط لذلك من الخطا تعريقهاlet bonus = 5; داخل الشرط بهالشكل

//  السطر9
// هنا الشرط خاطئ يجب استخدام and وليس or لانه في نص المسئلة ان عدد النقاط من ستين واكثر وا حل اكثر من 3 مسائل

//  السطر 15
//  console.log  بدلا من هنا استخدم return

//هنا الترتيب المنطقي يجب ان يكون اختبار "Finalist" قبل "Qualified" لانه ممكن احد يحقق الشروط السابقة لكنه في الحقيقة يستحق الاعلى

// الدالة المصححة في ملف باسم task1.js
