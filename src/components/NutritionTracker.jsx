import React, { useState } from 'react';
import { 
  Utensils, 
  Flame, 
  Plus, 
  Search, 
  Heart, 
  Check, 
  Trash2, 
  Sparkles,
  PieChart,
  Apple,
  Fish,
  Beef,
  Leaf
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sounds } from '../utils/soundEffects';

export const NutritionTracker = ({ nutrition, onAddMeal, onDeleteMeal }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCustomForm, setShowCustomForm] = useState(false);

  // Custom meal input state
  const [mealName, setMealName] = useState('');
  const [mealCategory, setMealCategory] = useState('Lunch');
  const [calories, setCalories] = useState(450);
  const [protein, setProtein] = useState(35);
  const [carbs, setCarbs] = useState(45);
  const [fat, setFat] = useState(12);

  // Curated student-favorite meal library directly inspired by the user's reference image!
  const presetCatalog = [
    {
      id: 'p-1',
      name: 'Spicy Thai Seafood Medley',
      tag: 'Seafood',
      calories: 430,
      protein: 42,
      carbs: 12,
      fat: 15,
      description: 'A fiery mix of shrimp, mussels, squid, and fresh crisp veggies sautéed in Thai chili garlic sauce.',
      img: 'https://images.unsplash.com/photo-1559847844-5315695dadae?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'p-2',
      name: 'Lemon-Herb Butter Salmon',
      tag: 'High-protein',
      calories: 620,
      protein: 46,
      carbs: 22,
      fat: 28,
      description: 'Pan-seared Atlantic salmon steak bathed in fresh lemon-herb butter glaze over steamed broccoli.',
      img: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'p-3',
      name: 'Whey Protein Cinnamon Rolled Oats',
      tag: 'Vegetarian',
      calories: 440,
      protein: 38,
      carbs: 56,
      fat: 8,
      description: 'Slow-cooked whole grain rolled oats whipped with vanilla whey isolate, cinnamon, and chia seeds.',
      img: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'p-4',
      name: 'Avocado Keto Egg & Grilled Chicken Bowl',
      tag: 'Keto',
      calories: 510,
      protein: 48,
      carbs: 8,
      fat: 32,
      description: 'Tender sous-vide chicken breast slices, two pasture-raised soft boiled eggs, sliced Hass avocado, and baby spinach.',
      img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 'p-5',
      name: 'Greek Yogurt Berry Parfait',
      tag: 'Vegetarian',
      calories: 260,
      protein: 24,
      carbs: 22,
      fat: 5,
      description: '0% fat strained Greek yogurt layered with wild blueberries, honey drizzle, and crushed almonds.',
      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80'
    }
  ];

  // Aggregations
  const totalCalories = nutrition.meals.reduce((sum, m) => sum + (m.calories || 0), 0);
  const totalProtein = nutrition.meals.reduce((sum, m) => sum + (m.protein || 0), 0);
  const totalCarbs = nutrition.meals.reduce((sum, m) => sum + (m.carbs || 0), 0);
  const totalFat = nutrition.meals.reduce((sum, m) => sum + (m.fat || 0), 0);

  const calProgress = Math.min(100, Math.round((totalCalories / nutrition.calorieGoal) * 100));
  const protProgress = Math.min(100, Math.round((totalProtein / nutrition.proteinGoal) * 100));

  const handleAddPreset = (item) => {
    sounds.playSuccess();
    onAddMeal({
      name: item.name,
      category: item.tag === 'Keto' ? 'Dinner' : item.tag === 'Vegetarian' ? 'Breakfast' : 'Lunch',
      calories: item.calories,
      protein: item.protein,
      carbs: item.carbs,
      fat: item.fat,
      img: item.img,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    if (!mealName.trim()) return;

    sounds.playSuccess();
    onAddMeal({
      name: mealName.trim(),
      category: mealCategory,
      calories: Number(calories),
      protein: Number(protein),
      carbs: Number(carbs),
      fat: Number(fat),
      img: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&q=80',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    setMealName('');
    setShowCustomForm(false);
  };

  const filteredCatalog = presetCatalog.filter(item => {
    const matchesCat = selectedCategory === 'All' || item.tag === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div id="nutrition" className="bg-white dark:bg-[#FFFFFF] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-card-soft">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400">
            <Utensils className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-[#141514]">
              Diet & Nutrition Monitor
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Macronutrient tracking, high-protein fuel, and smart student meals.
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setShowCustomForm(!showCustomForm);
          }}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-[#141514] text-xs font-semibold shadow-card-soft transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>{showCustomForm ? 'Close Form' : 'Custom Meal Entry'}</span>
        </button>
      </div>

      {/* MACRO BREAKDOWN CHIPS (Exactly styled after reference image with dark luxury contrast) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 my-6">
        {/* Calories Card */}
        <div className="p-4 rounded-2xl bg-slate-900 text-[#141514] border border-slate-800 shadow-card-dark">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-orange-500/20 text-orange-400">
              <Flame className="w-4 h-4 fill-orange-400" />
            </div>
            <span className="text-[11px] font-mono font-semibold text-slate-400">
              {calProgress}%
            </span>
          </div>
          <div className="text-xs text-slate-400 font-medium">Calories</div>
          <div className="text-xl sm:text-2xl font-extrabold font-mono mt-0.5 text-[#141514]">
            {totalCalories} <span className="text-xs font-normal text-slate-400">/ {nutrition.calorieGoal} kcal</span>
          </div>
          {/* Bar */}
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5">
            <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: `${calProgress}%` }} />
          </div>
        </div>

        {/* Protein Card (Hero Focus) */}
        <div className="p-4 rounded-2xl bg-slate-900 text-[#141514] border border-slate-800 shadow-card-dark">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <Beef className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-mono font-semibold text-emerald-400">
              {protProgress}%
            </span>
          </div>
          <div className="text-xs text-slate-400 font-medium">Proteins</div>
          <div className="text-xl sm:text-2xl font-extrabold font-mono mt-0.5 text-emerald-400">
            {totalProtein}g <span className="text-xs font-normal text-slate-400">/ {nutrition.proteinGoal}g target</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5">
            <div className="bg-emerald-400 h-1.5 rounded-full" style={{ width: `${protProgress}%` }} />
          </div>
        </div>

        {/* Carbs Card */}
        <div className="p-4 rounded-2xl bg-slate-900 text-[#141514] border border-slate-800 shadow-card-dark">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Apple className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-mono font-semibold text-slate-400">
              {Math.min(100, Math.round((totalCarbs / nutrition.carbsGoal) * 100))}%
            </span>
          </div>
          <div className="text-xs text-slate-400 font-medium">Carbohydrates</div>
          <div className="text-xl sm:text-2xl font-extrabold font-mono mt-0.5 text-[#141514]">
            {totalCarbs}g <span className="text-xs font-normal text-slate-400">/ {nutrition.carbsGoal}g</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5">
            <div className="bg-amber-400 h-1.5 rounded-full" style={{ width: `${Math.min(100, (totalCarbs / nutrition.carbsGoal) * 100)}%` }} />
          </div>
        </div>

        {/* Fats Card */}
        <div className="p-4 rounded-2xl bg-slate-900 text-[#141514] border border-slate-800 shadow-card-dark">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-xl bg-purple-500/20 text-purple-400">
              <Fish className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-mono font-semibold text-slate-400">
              {Math.min(100, Math.round((totalFat / nutrition.fatGoal) * 100))}%
            </span>
          </div>
          <div className="text-xs text-slate-400 font-medium">Healthy Fats</div>
          <div className="text-xl sm:text-2xl font-extrabold font-mono mt-0.5 text-[#141514]">
            {totalFat}g <span className="text-xs font-normal text-slate-400">/ {nutrition.fatGoal}g</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-1.5 mt-2.5">
            <div className="bg-purple-400 h-1.5 rounded-full" style={{ width: `${Math.min(100, (totalFat / nutrition.fatGoal) * 100)}%` }} />
          </div>
        </div>
      </div>

      {/* Custom Meal Form Modal/Drawer */}
      {showCustomForm && (
        <form onSubmit={handleCustomSubmit} className="my-6 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-indigo-100 dark:border-indigo-900/60 space-y-4">
          <div className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-wide">
            Add Custom Student Meal / Snack
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Meal Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Chipotle Double Chicken Salad"
                value={mealName}
                onChange={(e) => setMealName(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Meal Category</label>
              <select
                value={mealCategory}
                onChange={(e) => setMealCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Dinner">Dinner</option>
                <option value="Snack">Snack</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Calories</label>
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Protein (g)</label>
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Carbs (g)</label>
              <input
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              />
            </div>
            <div>
              <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1 block">Fat (g)</label>
              <input
                type="number"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-[#141514]"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setShowCustomForm(false)}
              className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-[#141514]"
            >
              Log Meal
            </button>
          </div>
        </form>
      )}

      {/* Two Column Section: Quick Meal Catalog (Reference UI) + Today's Logged Plates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        
        {/* LEFT: Curated Reference-Inspired Meal Catalog */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide font-mono">
              Quick Log Recipe Catalog (1-Click Add)
            </span>

            {/* Category Filter Pills (Vegetarian, Seafood, High-protein, Keto) */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {['All', 'Vegetarian', 'Seafood', 'High-protein', 'Keto'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedCategory(cat);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold transition-all shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-[#141514] shadow-sm'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search salmon, thai seafood, oatmeal, high-protein recipes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Catalog Cards Grid (Inspired directly by the reference image with photo, macros, follow/like, and description) */}
          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {filteredCatalog.map((item) => (
              <div
                key={item.id}
                className="p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-[#141514] hover:border-emerald-500/50 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group"
              >
                <div className="flex items-start gap-3.5">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl object-cover shrink-0 ring-2 ring-slate-100 dark:ring-slate-800 group-hover:scale-105 transition-transform"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-slate-900 dark:text-[#141514]">
                        {item.name}
                      </h4>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 font-semibold">
                        {item.tag}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {item.description}
                    </p>
                    {/* Macro chips */}
                    <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-[11px]">
                      <span className="px-2 py-0.5 rounded bg-orange-50 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 font-semibold">
                        {item.calories} kcal
                      </span>
                      <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 font-semibold">
                        {item.protein}g protein
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {item.carbs}g carbs
                      </span>
                      <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                        {item.fat}g fat
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => handleAddPreset(item)}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-[#141514] text-xs font-bold shadow-sm transition-all shrink-0 flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Log Meal</span>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Today's Logged Meals */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between pb-1">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide font-mono">
              Today's Logged Meals ({nutrition.meals.length})
            </span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-bold">
              {totalProtein}g Protein / {totalCalories} kcal
            </span>
          </div>

          <div className="space-y-3 max-h-[460px] overflow-y-auto pr-1">
            {nutrition.meals.length === 0 ? (
              <div className="p-8 text-center text-slate-400 dark:text-slate-500 text-xs">
                No meals logged today. Choose from the recipe catalog or add a custom meal.
              </div>
            ) : (
              nutrition.meals.map((meal) => (
                <div
                  key={meal.id}
                  className="p-3.5 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 flex items-center justify-between group hover:border-emerald-400/50 transition-all"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={meal.img || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=200&q=80'}
                      alt={meal.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <h5 className="text-xs font-bold text-slate-900 dark:text-[#141514]">
                          {meal.name}
                        </h5>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {meal.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                        <span className="font-semibold text-emerald-600 dark:text-emerald-400">{meal.protein}g P</span>
                        <span>•</span>
                        <span>{meal.calories} kcal</span>
                        <span>•</span>
                        <span>{meal.time}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      sounds.playClick();
                      onDeleteMeal(meal.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1.5 text-slate-400 hover:text-red-500 transition-all"
                    title="Remove logged meal"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
};
