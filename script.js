function suggestFood() {
    let name = document.getElementById("name").value;//يجيب القيمة المكتوبة في حقل الإدخال اللي id بتاعه "name"
    let weight = parseFloat(document.getElementById("weight").value);//يجيب قيمة الوزن من الـ input "weight"
    let height = parseFloat(document.getElementById("height").value);
    let age = parseFloat(document.getElementById("age").value);
    let gender = document.getElementById("gender").value;
    let mealBoxes = document.getElementById("mealBoxes");//بياخد العنصر كامل بنفسه.
    let mealList = document.getElementById("mealList");

    if (name === "" || isNaN(weight) || isNaN(height) || isNaN(age)) {
        alert("من فضلك أدخل جميع البيانات");
        return;
    }
    // حساب معدل حرق السعرات اليومية
    let totalCalories = gender === "male"
        ? 10 * weight + 6.25 * height - 5 * age + 5
        : 10 * weight + 6.25 * height - 5 * age - 161;

    // تقسيم السعرات على الوجبات
    let caloriesByMeal = {
        "فطار": totalCalories * 0.40,
        "غداء": totalCalories * 0.35,
        "عشاء": totalCalories * 0.20,
        "سناك": totalCalories * 0.05
    };
    // قائمة وجبات جاهزة
    let meals = [
        {name: "شوفان بالحليب", calories: 250, type: "فطار"},
        {name: "بيض مسلوق", calories: 200, type: "فطار"},
        {name: "صدر دجاج مشوي", calories: 300, type: "غداء"},
        {name: "سلطة خضار", calories: 150, type: "غداء"},
        {name: "تفاحة", calories: 80, type: "سناك"},
        {name: "مكسرات", calories: 100, type: "سناك"},
        {name: "سمك مشوي", calories: 350, type: "عشاء"},
        {name: "خضار سوتيه", calories: 120, type: "عشاء"}
    ];
    // مسح الصناديق السابقة
    mealBoxes.innerHTML = "";   //   علشان ميبقش فيه تكرار لما ندخل بيانات تاني   وتعرض النتيجة الجديده
    mealList.innerHTML = "";
    // عرض الاسم والسعرات الكلية
    let info = document.createElement("div");
    info.innerHTML = "<h3>مرحبًا " + name + " 👋</h3>" +
                     "<p>سعراتك اليومية التقريبية: <b>" + Math.round(totalCalories) + " سعر حراري</b></p>";
    mealBoxes.appendChild(info);
    // إنشاء صناديق لكل نوع وجبة
    let types = ["فطار", "غداء", "عشاء", "سناك"];
    types.forEach(function(type) {
    let box = document.createElement("div");
    box.className = "meal-box";

    if (type === "فطار") box.classList.add("fatar");
    if (type === "غداء") box.classList.add("ghada");
    if (type === "عشاء") box.classList.add("asha");
    if (type === "سناك") box.classList.add("snack");

    box.textContent = type + " (تقريبًا " + Math.round(caloriesByMeal[type]) + " سعر)";

    box.addEventListener("click", function() {
        showMeals(type, meals);
    });

    mealBoxes.appendChild(box);
    });
    }
    // دالة عرض الوجبات عند الضغط على الصندوق
function showMeals(type, meals) {
    let mealList = document.getElementById("mealList");
    mealList.innerHTML = "<h4>" + type + "</h4>";

    meals.forEach(function(meal) {
        if (meal.type === type) {
            let div = document.createElement("div");
            div.className = "meal";
            div.textContent = meal.name + " - " + meal.calories + " سعر";
            mealList.appendChild(div);
        }
    });
}