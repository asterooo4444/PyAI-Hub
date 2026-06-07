// js/practice.js - Core controller for the AI Practice Arena

// 1. Built-in Offline Challenges Database (Dual-language support)
const OFFLINE_CHALLENGES = [
    // === Topic 1: Basics ===
    {
        id: "sum_two",
        topic: "basics",
        difficulty: "easy",
        title: { en: "Sum of Two Numbers", ar: "جمع رقمين" },
        description: {
            en: "Write a function `sum_two(a, b)` that takes two numbers and returns their sum.",
            ar: "اكتب دالة باسم `sum_two(a, b)` تستقبل رقمين وترجع حاصل جمعهما."
        },
        starterCode: "def sum_two(a, b):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "sum_two(2, 3)", expected: "5", testScript: "assert sum_two(2, 3) == 5" },
            { input: "sum_two(-1, 5)", expected: "4", testScript: "assert sum_two(-1, 5) == 4" }
        ],
        hint: {
            en: "Use the + operator to return the sum of a and b directly.",
            ar: "استخدم عامل الجمع (+) لإرجاع مجموع a و b مباشرة."
        }
    },
    {
        id: "to_celsius",
        topic: "basics",
        difficulty: "medium",
        title: { en: "Fahrenheit to Celsius", ar: "تحويل الفهرنهايت إلى مئوي" },
        description: {
            en: "Write a function `to_celsius(f)` that converts Fahrenheit temperature to Celsius using the formula: `(f - 32) * 5/9`.",
            ar: "اكتب دالة باسم `to_celsius(f)` لتحويل درجة الحرارة من فهرنهايت إلى مئوية باستخدام الصيغة: `(f - 32) * 5/9`."
        },
        starterCode: "def to_celsius(f):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "to_celsius(32)", expected: "0.0", testScript: "assert abs(to_celsius(32) - 0.0) < 0.01" },
            { input: "to_celsius(104)", expected: "40.0", testScript: "assert abs(to_celsius(104) - 40.0) < 0.01" }
        ],
        hint: {
            en: "Use the standard arithmetic formula. Be careful with parenthesis order.",
            ar: "استخدم الصيغة الحسابية المعتادة. انتبه لترتيب الأقواس والعمليات."
        }
    },
    {
        id: "eval_expr",
        topic: "basics",
        difficulty: "hard",
        title: { en: "Math Expression Evaluator", ar: "حساب التعبيرات الرياضية" },
        description: {
            en: "Write a function `evaluate_expression(a, b, c)` that calculates `(a**2 + b**2) / c`. If `c` is 0, return `None` to avoid division by zero.",
            ar: "اكتب دالة باسم `evaluate_expression(a, b, c)` لحساب `(a**2 + b**2) / c`. إذا كانت قيمة `c` تساوي 0، ارجع `None` لتجنب خطأ القسمة على الصفر."
        },
        starterCode: "def evaluate_expression(a, b, c):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "evaluate_expression(3, 4, 5)", expected: "5.0", testScript: "assert evaluate_expression(3, 4, 5) == 5.0" },
            { input: "evaluate_expression(1, 2, 0)", expected: "None", testScript: "assert evaluate_expression(1, 2, 0) is None" }
        ],
        hint: {
            en: "First check if c == 0. If it is, return None. Otherwise, execute the equation.",
            ar: "تحقق أولاً مما إذا كانت قيمة c تساوي 0. إذا كانت كذلك، ارجع None. خلاف ذلك قم بإجراء العملية الحسابية."
        }
    },

    // === Topic 2: Conditions ===
    {
        id: "leap_year",
        topic: "conditions",
        difficulty: "easy",
        title: { en: "Leap Year Checker", ar: "التحقق من السنة الكبيسة" },
        description: {
            en: "Write a function `is_leap_year(year)` that returns `True` if the year is a leap year, and `False` otherwise.\n\nRules:\n- A year is leap if it is divisible by 4.\n- However, if it is divisible by 100, it is NOT leap, unless it is also divisible by 400.",
            ar: "اكتب دالة باسم `is_leap_year(year)` ترجع `True` إذا كانت السنة كبيسة، و `False` خلاف ذلك.\n\nالقواعد:\n- تكون السنة كبيسة إذا كانت تقبل القسمة على 4.\n- ولكن إذا كانت تقبل القسمة على 100، فهي ليست كبيسة، إلا إذا كانت تقبل القسمة أيضاً على 400."
        },
        starterCode: "def is_leap_year(year):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "is_leap_year(2020)", expected: "True", testScript: "assert is_leap_year(2020) == True" },
            { input: "is_leap_year(2100)", expected: "False", testScript: "assert is_leap_year(2100) == False" },
            { input: "is_leap_year(2000)", expected: "True", testScript: "assert is_leap_year(2000) == True" }
        ],
        hint: {
            en: "Combine conditions using 'and' & 'or', or use nested if-else statements. Check divisibility using `%` operator.",
            ar: "ادمج الشروط باستخدام 'and' و 'or'، أو استخدم جمل شرطية متداخلة. تحقق من قابلية القسمة باستخدام عامل باقي القسمة `%`."
        }
    },
    {
        id: "ticket_price",
        topic: "conditions",
        difficulty: "medium",
        title: { en: "Ticket Price Calculator", ar: "حساب سعر التذكرة" },
        description: {
            en: "Write a function `get_ticket_price(age, is_student)` that returns the ticket price based on age:\n- Under 5: Free (0)\n- Age 5 to 18: $10\n- Over 18: $20\n- If `is_student` is `True`, they receive a 50% discount on the calculated price.",
            ar: "اكتب دالة باسم `get_ticket_price(age, is_student)` لحساب سعر التذكرة:\n- تحت 5 سنوات: مجاناً (0)\n- من 5 إلى 18 سنة: 10 دولارات\n- فوق 18 سنة: 20 دولار\n- إذا كان `is_student` يساوي `True` يحصل على خصم 50% على السعر النهائي."
        },
        starterCode: "def get_ticket_price(age, is_student):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "get_ticket_price(3, False)", expected: "0", testScript: "assert get_ticket_price(3, False) == 0" },
            { input: "get_ticket_price(15, True)", expected: "5.0", testScript: "assert get_ticket_price(15, True) == 5.0" },
            { input: "get_ticket_price(25, True)", expected: "10.0", testScript: "assert get_ticket_price(25, True) == 10.0" }
        ],
        hint: {
            en: "Calculate the base price using if-elif-else statements, then multiply it by 0.5 if is_student is True.",
            ar: "احسب السعر الأساسي أولاً باستخدام جمل الشرط، ثم اضرب الناتج في 0.5 إذا كانت قيمة is_student هي True."
        }
    },
    {
        id: "find_quad",
        topic: "conditions",
        difficulty: "hard",
        title: { en: "Quadrant Finder", ar: "تحديد ربع الإحداثيات" },
        description: {
            en: "Write a function `find_quadrant(x, y)` that returns the quadrant of point (x, y):\n- Quadrant 1: x > 0, y > 0\n- Quadrant 2: x < 0, y > 0\n- Quadrant 3: x < 0, y < 0\n- Quadrant 4: x > 0, y < 0\n- If it lies exactly at (0,0), return 'Origin'.\n- If it lies on either the x or y axis, return 'Axis'.",
            ar: "اكتب دالة باسم `find_quadrant(x, y)` لتحديد ربع النقطة (x, y):\n- الربع الأول: x > 0 و y > 0\n- الربع الثاني: x < 0 و y > 0\n- الربع الثالث: x < 0 و y < 0\n- الربع الرابع: x > 0 و y < 0\n- إذا كانت النقطة عند (0,0) بالضبط، ارجع 'Origin'.\n- إذا كانت النقطة تقع على أي من المحورين، ارجع 'Axis'."
        },
        starterCode: "def find_quadrant(x, y):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "find_quadrant(1, 2)", expected: "1", testScript: "assert find_quadrant(1, 2) == 1" },
            { input: "find_quadrant(0, 0)", expected: "Origin", testScript: "assert find_quadrant(0, 0) == 'Origin'" },
            { input: "find_quadrant(3, 0)", expected: "Axis", testScript: "assert find_quadrant(3, 0) == 'Axis'" }
        ],
        hint: {
            en: "First check for Origin (x == 0 and y == 0), then check for Axis (x == 0 or y == 0), then determine the quadrants.",
            ar: "تحقق أولاً من نقطة الأصل (x == 0 و y == 0)، ثم من المحاور (x == 0 أو y == 0)، ثم حدد الربع."
        }
    },

    // === Topic 3: Loops ===
    {
        id: "sum_evens",
        topic: "loops",
        difficulty: "easy",
        title: { en: "Sum of Even Numbers", ar: "مجموع الأرقام الزوجية" },
        description: {
            en: "Write a function `sum_evens(n)` that returns the sum of all positive even numbers less than or equal to `n`.",
            ar: "اكتب دالة باسم `sum_evens(n)` ترجع مجموع جميع الأرقام الزوجية الموجبة الأقل من أو تساوي `n`."
        },
        starterCode: "def sum_evens(n):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "sum_evens(10)", expected: "30", testScript: "assert sum_evens(10) == 30" },
            { input: "sum_evens(5)", expected: "6", testScript: "assert sum_evens(5) == 6" }
        ],
        hint: {
            en: "You can use a `for` loop with a `range` starting from 2, stepping by 2: `range(2, n + 1, 2)`.",
            ar: "يمكنك استخدام حلقة `for` مع الدالة `range` تبدأ من 2 وتتحرك بخطوة مقدارها 2: `range(2, n + 1, 2)`."
        }
    },
    {
        id: "prime_check",
        topic: "loops",
        difficulty: "medium",
        title: { en: "Prime Number Checker", ar: "فحص الرقم الأولي" },
        description: {
            en: "Write a function `is_prime(n)` that returns `True` if `n` is a prime number, and `False` otherwise. (A prime number is > 1 and has no positive divisors other than 1 and itself).",
            ar: "اكتب دالة باسم `is_prime(n)` ترجع `True` إذا كان الرقم `n` أولياً، و `False` خلاف ذلك. (العدد الأولي هو عدد أكبر من 1 ولا يقبل القسمة إلا على نفسه وعلى 1)."
        },
        starterCode: "def is_prime(n):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "is_prime(11)", expected: "True", testScript: "assert is_prime(11) == True" },
            { input: "is_prime(4)", expected: "False", testScript: "assert is_prime(4) == False" },
            { input: "is_prime(1)", expected: "False", testScript: "assert is_prime(1) == False" }
        ],
        hint: {
            en: "Numbers <= 1 are not prime. Loop from 2 up to the square root of n (or n-1) and check if n is divisible by any of those values.",
            ar: "الأرقام الأقل من أو تساوي 1 ليست أولية. مر بحلقة من 2 إلى n-1 وتحقق من وجود أي قيم تقبل القسمة على n."
        }
    },
    {
        id: "mult_table",
        topic: "loops",
        difficulty: "hard",
        title: { en: "Multiplication Table", ar: "جدول الضرب الثنائي" },
        description: {
            en: "Write a function `mult_table(n)` that returns a nested list representing a multiplication table of size `n` x `n`.\nExample for n=3: `[[1, 2, 3], [2, 4, 6], [3, 6, 9]]`.",
            ar: "اكتب دالة باسم `mult_table(n)` ترجع قائمة متداخلة تمثل جدول الضرب بحجم `n` x `n`.\nمثال عندما n=3: `[[1, 2, 3], [2, 4, 6], [3, 6, 9]]`."
        },
        starterCode: "def mult_table(n):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "mult_table(3)", expected: "[[1, 2, 3], [2, 4, 6], [3, 6, 9]]", testScript: "assert mult_table(3) == [[1, 2, 3], [2, 4, 6], [3, 6, 9]]" },
            { input: "mult_table(1)", expected: "[[1]]", testScript: "assert mult_table(1) == [[1]]" }
        ],
        hint: {
            en: "Use nested loops: an outer loop for rows, and an inner loop for columns. Append lists representing each row.",
            ar: "استخدم حلقات تكرارية متداخلة: حلقة خارجية للأسطر، وحلقة داخلية للأعمدة."
        }
    },

    // === Topic 4: Lists ===
    {
        id: "list_avg",
        topic: "lists",
        difficulty: "easy",
        title: { en: "List Average", ar: "متوسط قيم القائمة" },
        description: {
            en: "Write a function `list_average(numbers)` that takes a list of numbers and returns their average. If the list is empty, return `0`.",
            ar: "اكتب دالة باسم `list_average(numbers)` تستقبل قائمة أرقام وترجع متوسط قيمها. إذا كانت القائمة فارغة، ارجع `0`."
        },
        starterCode: "def list_average(numbers):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "list_average([1, 2, 3, 4, 5])", expected: "3.0", testScript: "assert list_average([1, 2, 3, 4, 5]) == 3.0" },
            { input: "list_average([])", expected: "0", testScript: "assert list_average([]) == 0" }
        ],
        hint: {
            en: "Check if the list is empty first using len(). Otherwise, use sum(numbers) / len(numbers).",
            ar: "تحقق أولاً مما إذا كانت القائمة فارغة. خلاف ذلك، اقسم مجموع القيم على عددها."
        }
    },
    {
        id: "second_large",
        topic: "lists",
        difficulty: "medium",
        title: { en: "Second Largest Value", ar: "ثاني أكبر قيمة" },
        description: {
            en: "Write a function `second_largest(numbers)` that returns the second largest unique number in a list. If such a value doesn't exist, return `None`.",
            ar: "اكتب دالة باسم `second_largest(numbers)` ترجع ثاني أكبر رقم فريد في قائمة معينة. في حال عدم وجود هذه القيمة، ارجع `None`."
        },
        starterCode: "def second_largest(numbers):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "second_largest([10, 20, 20, 15])", expected: "15", testScript: "assert second_largest([10, 20, 20, 15]) == 15" },
            { input: "second_largest([5, 5, 5])", expected: "None", testScript: "assert second_largest([5, 5, 5]) is None" }
        ],
        hint: {
            en: "Convert the list to a set to remove duplicates, convert it back to a list, sort it, and get the second element from the end.",
            ar: "حول القائمة إلى مجموعة (set) لإزالة التكرار، ثم حولها لقائمة جديدة وقم بفرزها لمعرفة القيمة المطلوبة."
        }
    },
    {
        id: "merge_sorted",
        topic: "lists",
        difficulty: "hard",
        title: { en: "Merge Sorted Lists", ar: "دمج قائمتين مرتبتين" },
        description: {
            en: "Write a function `merge_lists(lst1, lst2)` that merges two sorted lists into one sorted list without using the built-in `sort()` or `sorted()` methods.",
            ar: "اكتب دالة باسم `merge_lists(lst1, lst2)` لدمج قائمتين مرتبتين في قائمة واحدة مرتبة دون استخدام الدوال المدمجة لترتيب القوائم مثل `sort()` أو `sorted()`."
        },
        starterCode: "def merge_lists(lst1, lst2):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "merge_lists([1, 3, 5], [2, 4, 6])", expected: "[1, 2, 3, 4, 5, 6]", testScript: "assert merge_lists([1, 3, 5], [2, 4, 6]) == [1, 2, 3, 4, 5, 6]" },
            { input: "merge_lists([], [1, 2])", expected: "[1, 2]", testScript: "assert merge_lists([], [1, 2]) == [1, 2]" }
        ],
        hint: {
            en: "Use two pointers, comparing elements from each list and appending the smaller one to a new list. Advance pointers accordingly.",
            ar: "استخدم مؤشرين للمرور على القائمتين ومقارنة العناصر، ثم إضافة الأصغر منهما في كل مرة لقائمة النتائج."
        }
    },

    // === Topic 5: Dicts ===
    {
        id: "get_email",
        topic: "dicts",
        difficulty: "easy",
        title: { en: "Email Finder", ar: "البحث عن البريد الإلكتروني" },
        description: {
            en: "Write a function `get_email(contacts, name)` that searches for a `name` key in a dictionary `contacts` and returns its email value. If the name does not exist, return `'Not Found'`.",
            ar: "اكتب دالة باسم `get_email(contacts, name)` للبحث عن الاسم `name` في قاموس جهات الاتصال `contacts` وإرجاع البريد الإلكتروني الخاص به. إذا لم يكن متوفراً، ارجع النص `'Not Found'`."
        },
        starterCode: "def get_email(contacts, name):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "get_email({'Ali': 'ali@mail.com'}, 'Ali')", expected: "ali@mail.com", testScript: "assert get_email({'Ali': 'ali@mail.com'}, 'Ali') == 'ali@mail.com'" },
            { input: "get_email({'Ali': 'ali@mail.com'}, 'Sarah')", expected: "Not Found", testScript: "assert get_email({'Ali': 'ali@mail.com'}, 'Sarah') == 'Not Found'" }
        ],
        hint: {
            en: "Use the `dict.get(key, default)` method to retrieve values with a fallback safely.",
            ar: "استخدم طريقة الوصول الآمن للقاموس `dict.get(key, default_value)`."
        }
    },
    {
        id: "word_count",
        topic: "dicts",
        difficulty: "medium",
        title: { en: "Word Frequency Counter", ar: "حساب تكرار الكلمات" },
        description: {
            en: "Write a function `word_frequency(sentence)` that takes a sentence string and returns a dictionary with each word as the key and its frequency count as the value. Ignore case (convert all to lowercase) and split by spaces.",
            ar: "اكتب دالة باسم `word_frequency(sentence)` تستقبل نصاً وترجع قاموساً يحتوي على كل كلمة كمفتاح وعدد مرات تكرارها كقيمة. تجاهل حالة الأحرف (حول الكل لأحرف صغيرة) وقم بالتقسيم عبر المسافات."
        },
        starterCode: "def word_frequency(sentence):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "word_frequency('Python is python')", expected: "{'python': 2, 'is': 1}", testScript: "assert word_frequency('Python is python') == {'python': 2, 'is': 1}" },
            { input: "word_frequency('hello')", expected: "{'hello': 1}", testScript: "assert word_frequency('hello') == {'hello': 1}" }
        ],
        hint: {
            en: "Convert the string to lowercase using `.lower()`, split it using `.split()`, then loop through the words to populate your dictionary.",
            ar: "حول النص إلى أحرف صغيرة باستخدام `.lower()`، ثم قسّمه باستخدام `.split()`، ومر بحلقة تكرارية لتعبئة القاموس."
        }
    },
    {
        id: "invert_dict",
        topic: "dicts",
        difficulty: "hard",
        title: { en: "Invert Dictionary", ar: "عكس مفاتيح وقيم القاموس" },
        description: {
            en: "Write a function `invert_dict(d)` that inverts keys and values of dictionary `d`. Since different keys can have the same value, group keys sharing the same value together in a sorted list as the new dictionary's values.\nExample: `{'a': 1, 'b': 2, 'c': 1}` -> `{1: ['a', 'c'], 2: ['b']}`.",
            ar: "اكتب دالة باسم `invert_dict(d)` لعكس مفاتيح وقيم القاموس `d`. وبما أن عدة مفاتيح قد تتشارك نفس القيمة، قم بتجميع المفاتيح المتشابهة في قائمة مرتبة كقيمة للمفتاح الجديد.\nمثال: `{'a': 1, 'b': 2, 'c': 1}` -> `{1: ['a', 'c'], 2: ['b']}`."
        },
        starterCode: "def invert_dict(d):\n    # Write your code here\n    pass\n",
        testCases: [
            {
                input: "invert_dict({'a': 1, 'b': 2, 'c': 1})",
                expected: "{1: ['a', 'c'], 2: ['b']}",
                testScript: "res = invert_dict({'a': 1, 'b': 2, 'c': 1}); sorted_res = {k: sorted(v) for k, v in res.items()}; assert sorted_res == {1: ['a', 'c'], 2: ['b']}"
            }
        ],
        hint: {
            en: "Loop through the items (key, value) in dict d. If value is not already a key in the new dict, initialize it with a list. Append key and sort.",
            ar: "مر على عناصر القاموس. إذا لم يكن المفتاح الجديد موجوداً، أنشئه بقائمة فارغة، ثم أضف المفاتيح القديمة ورتب القائمة."
        }
    },

    // === Topic 6: Functions ===
    {
        id: "square_num",
        topic: "functions",
        difficulty: "easy",
        title: { en: "Square a Number", ar: "مربع الرقم" },
        description: {
            en: "Write a function `square(x)` that takes a number `x` and returns its square.",
            ar: "اكتب دالة باسم `square(x)` تستقبل رقماً `x` وترجع قيمته مربعة (مرفوعة للأس 2)."
        },
        starterCode: "def square(x):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "square(4)", expected: "16", testScript: "assert square(4) == 16" },
            { input: "square(-3)", expected: "9", testScript: "assert square(-3) == 9" }
        ],
        hint: {
            en: "Return `x * x` or `x ** 2`.",
            ar: "ارجع `x * x` أو `x ** 2`."
        }
    },
    {
        id: "fibonacci",
        topic: "functions",
        difficulty: "medium",
        title: { en: "Fibonacci Sequence", ar: "سلسلة فيبوناتشي" },
        description: {
            en: "Write a function `fibonacci(n)` that returns a list containing the first `n` numbers of the Fibonacci sequence. The sequence starts with `0` and `1`, and each subsequent number is the sum of the previous two.",
            ar: "اكتب دالة باسم `fibonacci(n)` ترجع قائمة تحتوي على أول `n` أرقام من سلسلة فيبوناتشي. تبدأ السلسلة بـ `0` و `1`، وكل رقم يلي ذلك هو مجموع الرقمين السابقين."
        },
        starterCode: "def fibonacci(n):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "fibonacci(5)", expected: "[0, 1, 1, 2, 3]", testScript: "assert fibonacci(5) == [0, 1, 1, 2, 3]" },
            { input: "fibonacci(1)", expected: "[0]", testScript: "assert fibonacci(1) == [0]" },
            { input: "fibonacci(0)", expected: "[]", testScript: "assert fibonacci(0) == []" }
        ],
        hint: {
            en: "Handle edge cases for n <= 0, n == 1. Initialize a list `[0, 1]` and use a loop to append `lst[-1] + lst[-2]` until you reach length n.",
            ar: "تعامل مع الحالات الخاصة (n <= 0 و n == 1). ابدأ بقائمة `[0, 1]` ثم استخدم حلقة تكرار لإضافة مجموع آخر عنصرين `lst[-1] + lst[-2]` حتى يصل طول القائمة إلى n."
        }
    },
    {
        id: "factorial_rec",
        topic: "functions",
        difficulty: "hard",
        title: { en: "Recursive Factorial", ar: "المضروب التعاودي" },
        description: {
            en: "Write a recursive function `factorial(n)` that returns the factorial of `n`. (e.g. 5! = 5 * 4 * 3 * 2 * 1 = 120). If `n` is negative, return `None`.",
            ar: "اكتب دالة تعاودية (recursive function) باسم `factorial(n)` لحساب مضروب العدد `n`. إذا كانت قيمة `n` سالبة، ارجع `None`."
        },
        starterCode: "def factorial(n):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "factorial(5)", expected: "120", testScript: "assert factorial(5) == 120" },
            { input: "factorial(0)", expected: "1", testScript: "assert factorial(0) == 1" },
            { input: "factorial(-5)", expected: "None", testScript: "assert factorial(-5) is None" }
        ],
        hint: {
            en: "Use n == 0 or n == 1 as base cases (returning 1). Otherwise return n * factorial(n - 1). Check for negative values first.",
            ar: "استخدم الحالات القاعدية (n == 0 أو n == 1) لإرجاع 1. خلاف ذلك اضرب n في استدعاء الدالة للمتغير ناقصاً واحد."
        }
    },

    // === Topic 7: OOP ===
    {
        id: "rect_class",
        topic: "oop",
        difficulty: "easy",
        title: { en: "Rectangle Class", ar: "كلاس المستطيل" },
        description: {
            en: "Define a class `Rectangle` with an `__init__(self, width, height)` method to store dimensions, and an `area(self)` method that calculates and returns its area.",
            ar: "قم بتعريف كلاس باسم `Rectangle` يحتوي على دالة بناء لتخزين الأبعاد `__init__(self, width, height)`، ودالة `area(self)` لحساب وإرجاع مساحة المستطيل."
        },
        starterCode: "class Rectangle:\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "r = Rectangle(4, 5); r.area()", expected: "20", testScript: "r = Rectangle(4, 5); assert r.area() == 20" }
        ],
        hint: {
            en: "Store width and height in self variables. Area is calculated by multiplying self.width by self.height.",
            ar: "قم بتخزين الأبعاد في متغيرات الكائن (self)، وقم بحساب المساحة بضرب العرض في الارتفاع."
        }
    },
    {
        id: "bank_account",
        topic: "oop",
        difficulty: "medium",
        title: { en: "Bank Account Class", ar: "كلاس الحساب البنكي" },
        description: {
            en: "Create a class `BankAccount` with:\n- An `__init__(self, owner, balance=0.0)` method.\n- A `deposit(self, amount)` method that adds to balance and returns the new balance.\n- A `withdraw(self, amount)` method that subtracts from balance if sufficient funds exist, otherwise prints 'Insufficient funds' and keeps balance unchanged. Returns the balance.",
            ar: "قم بإنشاء كلاس باسم `BankAccount` يحتوي على:\n- دالة البناء `__init__(self, owner, balance=0.0)` لتحديد المالك والرصيد البدئي.\n- دالة `deposit(self, amount)` لإضافة مبلغ للرصيد وإرجاع الرصيد الجديد.\n- دالة `withdraw(self, amount)` لخصم مبلغ من الرصيد في حال كفاية الرصيد، وإلا تطبع 'Insufficient funds' وتترك الرصيد كما هو. تعيد الدالة قيمة الرصيد الحالي."
        },
        starterCode: "class BankAccount:\n    # Write your class here\n    pass\n",
        testCases: [
            {
                input: "acc = BankAccount('Ahmed', 100); acc.deposit(50); acc.withdraw(30)",
                expected: "120.0",
                testScript: "acc = BankAccount('Ahmed', 100.0); assert acc.deposit(50) == 150.0; assert acc.withdraw(30) == 120.0; assert acc.withdraw(200) == 120.0"
            }
        ],
        hint: {
            en: "Store owner and balance as instance variables (`self.owner` and `self.balance`). In withdraw, compare amount to self.balance before subtracting.",
            ar: "قم بتخزين المالك والرصيد كمتغيرات كائن (`self.owner` و `self.balance`). في السحب، قارن المبلغ بالرصيد أولاً قبل الخصم."
        }
    },
    {
        id: "lib_system",
        topic: "oop",
        difficulty: "hard",
        title: { en: "Library System", ar: "نظام إدارة المكتبة" },
        description: {
            en: "Define two classes:\n- `Book` with `__init__(self, title, author)` and `is_available = True`.\n- `Library` with `__init__(self)` that initializes an empty list `books`. Add `add_book(self, book)` method, and `borrow_book(self, title)` which searches for the book. If found and available, set availability to `False` and return `'Borrowed'`. If not available, return `'Not Available'`. If not found in libraries, return `'Not Found'`.",
            ar: "قم بتعريف كلاسين:\n- الكلاس الأول `Book` يحتوي على دالة بناء لتحديد العنوان والمؤلف ومتغير متاح `is_available = True` بشكل افتراضي.\n- الكلاس الثاني `Library` يحتوي على قائمة فارغة للكتب. يملك دالة `add_book(self, book)` لإضافة كتاب، ودالة `borrow_book(self, title)` للبحث عن كتاب واستعارته. في حال وجوده وصلاحيته يغير توافره لـ `False` ويعيد `'Borrowed'`، وإذا كان مستعاراً يعيد `'Not Available'`، وإذا لم يكن موجوداً يعيد `'Not Found'`."
        },
        starterCode: "class Book:\n    # Define Book here\n    pass\n\nclass Library:\n    # Define Library here\n    pass\n",
        testCases: [
            {
                input: "lib = Library(); lib.add_book(Book('Python', 'Ahmed')); lib.borrow_book('Python')",
                expected: "Borrowed",
                testScript: "b1 = Book('Python', 'Ahmed'); lib = Library(); lib.add_book(b1); assert lib.borrow_book('Python') == 'Borrowed'; assert lib.borrow_book('Python') == 'Not Available'; assert lib.borrow_book('Java') == 'Not Found'"
            }
        ],
        hint: {
            en: "In Library.borrow_book, loop through the book items and check their titles. Verify if the book is available before borrowing it.",
            ar: "في دالة استعارة الكتب بداخل المكتبة، مر بحلقة تفقدية على العناوين وقارنها، وتحقق من قيمة المتغير is_available."
        }
    },

    // === Topic 8: AI / Data Science ===
    {
        id: "np_create",
        topic: "ai",
        difficulty: "easy",
        title: { en: "NumPy Identity Matrix", ar: "إنشاء مصفوفة NumPy المحايدة" },
        description: {
            en: "Write a function `create_identity(n)` that returns an `n` x `n` identity NumPy matrix (ones on the diagonal, zeros elsewhere). NumPy standard library is loaded.",
            ar: "اكتب دالة باسم `create_identity(n)` ترجع مصفوفة NumPy محايدة (Identity Matrix) بحجم `n` x `n` (واحد على القطر الرئيسي وأصفار في باقي الأماكن). (مكتبة NumPy محملة بالكامل)."
        },
        starterCode: "import numpy as np\n\ndef create_identity(n):\n    # Write your code here\n    pass\n",
        testCases: [
            { input: "create_identity(3)", expected: "[[1, 0, 0], [0, 1, 0], [0, 0, 1]]", testScript: "import numpy as np; assert np.allclose(create_identity(3), np.eye(3))" }
        ],
        hint: {
            en: "Use the built-in NumPy function `np.eye(n)`.",
            ar: "استخدم الدالة المدمجة في NumPy وهي `np.eye(n)`."
        }
    },
    {
        id: "pd_summary",
        topic: "ai",
        difficulty: "medium",
        title: { en: "Pandas Missing Summary", ar: "ملخص القيم المفقودة في Pandas" },
        description: {
            en: "Write a function `missing_summary(df)` that takes a Pandas DataFrame and returns a dictionary containing column names as keys and their count of missing (NaN) values as values. Only include columns that have at least 1 missing value.",
            ar: "اكتب دالة باسم `missing_summary(df)` تستقبل DataFrame من مكتبة Pandas وترجع قاموساً يحتوي على أسماء الأعمدة كمفاتيح، وعدد القيم المفقودة (NaN) في كل عمود كقيم. أدرج فقط الأعمدة التي تملك قيمة مفقودة واحدة على الأقل."
        },
        starterCode: "import pandas as pd\n\ndef missing_summary(df):\n    # Write your code here\n    pass\n",
        testCases: [
            {
                input: "missing_summary(pd.DataFrame({'A': [1, None], 'B': [3, 4]}))",
                expected: "{'A': 1}",
                testScript: "import pandas as pd; df = pd.DataFrame({'A': [1.0, None], 'B': [None, None], 'C': [3, 4]}); res = missing_summary(df); assert res == {'A': 1, 'B': 2}"
            }
        ],
        hint: {
            en: "Use `df.isnull().sum()` to get series of counts. Convert it to a dictionary and filter keys with values > 0.",
            ar: "استخدم `df.isnull().sum()` للحصول على مجموع الفراغات في الأعمدة، ثم حولها لقاموس وقم بتصفية القيم الأكبر من الصفر."
        }
    },
    {
        id: "numpy_norm",
        topic: "ai",
        difficulty: "hard",
        title: { en: "NumPy Array Normalization", ar: "مكتبة NumPy: توحيد مصفوفة" },
        description: {
            en: "Write a function `normalize_array(arr)` that takes a 1D NumPy array and normalizes it using the formula: `(arr - mean) / std`.\nReturns the normalized array. Note: NumPy standard package is pre-loaded.",
            ar: "اكتب دالة باسم `normalize_array(arr)` تستقبل مصفوفة NumPy أحادية البعد وتقوم بتوحيد قيمها (normalization) باستخدام الصيغة: `(arr - mean) / std`.\nترجع الدالة المصفوفة الناتجة. (ملاحظة: مكتبة NumPy ستُحمّل تلقائياً في الخلفية)."
        },
        starterCode: "import numpy as np\n\ndef normalize_array(arr):\n    # Write your code here\n    pass\n",
        testCases: [
            {
                input: "normalize_array(np.array([1, 2, 3]))",
                expected: "[-1.224, 0.0, 1.224]",
                testScript: "import numpy as np; arr = np.array([1.0, 2.0, 3.0]); res = normalize_array(arr); expected = (arr - arr.mean()) / arr.std(); assert np.allclose(res, expected)"
            }
        ],
        hint: {
            en: "Use NumPy methods `arr.mean()` and `arr.std()` to perform vector operations on the array.",
            ar: "استخدم دوال NumPy المدمجة `arr.mean()` و `arr.std()` لإجراء العمليات الحسابية على المصفوفة بكفاءة."
        }
    }
];

// 2. Global State Variables
let pyodideInstance = null;
let pyodideLoading = false;
let currentChallenge = null;
let selectedDifficulty = "easy";
let selectedTopic = "basics";

// 3. UI Helper: Log Console Output
function logConsole(text, type = 'stdout') {
    const consoleContainer = document.getElementById("console-output");
    if (!consoleContainer) return;
    
    const cleanText = text.replace(/TEST_RESULTS_JSON:.*/, ''); // Hide test result JSON string from stdout
    if (cleanText.trim() === '' && text.includes('TEST_RESULTS_JSON:')) return;

    const span = document.createElement("div");
    span.className = `console-line ${type}`;
    span.textContent = cleanText;
    consoleContainer.appendChild(span);
    consoleContainer.scrollTop = consoleContainer.scrollHeight;
}

// Clear Virtual Console
function clearConsole() {
    const consoleContainer = document.getElementById("console-output");
    if (consoleContainer) consoleContainer.innerHTML = "";
}

// 4. Pyodide Initialization
async function initPyodide() {
    if (pyodideInstance || pyodideLoading) return;
    pyodideLoading = true;
    
    const statusText = document.getElementById("engine-status-text");
    const statusDot = document.getElementById("engine-status-dot");
    const isAr = localStorage.getItem('lang') === 'ar';

    if (statusText) statusText.textContent = isAr ? "تحميل محرك بايثون (Pyodide)..." : "Loading Python WebAssembly Engine...";
    if (statusDot) statusDot.style.backgroundColor = "var(--warning)";

    try {
        pyodideInstance = await loadPyodide({
            stdout: (text) => logConsole(text, 'stdout'),
            stderr: (text) => logConsole(text, 'stderr')
        });

        // Initialize status badge
        if (statusText) statusText.textContent = isAr ? "محرك بايثون جاهز" : "Python Engine Online";
        if (statusDot) {
            statusDot.style.backgroundColor = "var(--success)";
            statusDot.classList.add("pulse");
        }
        pyodideLoading = false;
        console.log("Pyodide Engine Successfully Loaded via WebAssembly!");
    } catch (err) {
        console.error("Failed to load Pyodide:", err);
        if (statusText) statusText.textContent = isAr ? "خطأ في تحميل المحرك" : "Python Engine Error";
        if (statusDot) statusDot.style.backgroundColor = "var(--danger)";
        pyodideLoading = false;
    }
}

// Lazy Load Packages (NumPy & Pandas)
async function loadPyPackages(packages) {
    if (!pyodideInstance) {
        await initPyodide();
    }
    const statusText = document.getElementById("engine-status-text");
    const isAr = localStorage.getItem('lang') === 'ar';
    
    if (statusText) statusText.textContent = isAr ? "تحميل المكتبات البرمجية..." : "Loading required Python packages...";
    
    try {
        await pyodideInstance.loadPackage(packages);
        if (statusText) statusText.textContent = isAr ? "محرك بايثون جاهز" : "Python Engine Online";
    } catch (err) {
        console.error("Error loading packages:", err);
        logConsole(`Error loading packages ${packages}: ${err.message}`, 'stderr');
        if (statusText) statusText.textContent = isAr ? "فشل تحميل المكتبات" : "Package Load Failed";
    }
}

// 5. Challenges Selection & Generator
function renderChallenge(challenge) {
    currentChallenge = challenge;
    const isAr = localStorage.getItem('lang') === 'ar';
    
    // Set text contents
    const titleEl = document.getElementById("challenge-title");
    const descEl = document.getElementById("challenge-desc");
    const topicBadge = document.getElementById("challenge-topic-badge");
    const diffBadge = document.getElementById("challenge-difficulty-badge");
    const editor = document.getElementById("code-editor-area");

    if (titleEl) titleEl.textContent = challenge.title[isAr ? 'ar' : 'en'] || challenge.title;
    
    // Render description, formatting newlines as paragraphs/brs
    if (descEl) {
        const descText = challenge.description[isAr ? 'ar' : 'en'] || challenge.description;
        descEl.innerHTML = descText.replace(/\n/g, "<br>");
    }

    if (topicBadge) {
        topicBadge.textContent = challenge.topic.toUpperCase();
    }

    if (diffBadge) {
        diffBadge.textContent = isAr ? (challenge.difficulty === 'easy' ? 'سهل' : challenge.difficulty === 'medium' ? 'متوسط' : 'صعب') : challenge.difficulty.toUpperCase();
        diffBadge.className = `badge badge-${challenge.difficulty}`;
    }

    if (editor) {
        editor.value = challenge.starterCode;
        updateLineNumbers();
    }

    // Reset console & tabs
    clearConsole();
    showTab("console");
    resetTestCasesUI(challenge.testCases);

    // If challenge uses numpy or pandas, trigger load package asynchronously
    if (challenge.id === "numpy_norm" || (challenge.starterCode && challenge.starterCode.includes("import numpy"))) {
        loadPyPackages(["numpy"]);
    } else if (challenge.id === "pandas_clean" || (challenge.starterCode && challenge.starterCode.includes("import pandas"))) {
        loadPyPackages(["numpy", "pandas"]);
    }
}

// Reset the tests panel list
function resetTestCasesUI(testCases) {
    const list = document.getElementById("test-cases-list");
    if (!list) return;
    list.innerHTML = "";
    
    const isAr = localStorage.getItem('lang') === 'ar';

    testCases.forEach((tc, idx) => {
        const div = document.createElement("div");
        div.className = "test-case-item pending";
        div.id = `test-case-${idx}`;
        div.innerHTML = `
            <div class="test-header">
                <span class="test-status-icon"><i class="fa-solid fa-circle-notch fa-spin"></i></span>
                <span class="test-title">${isAr ? 'حالة اختبار' : 'Test Case'} #${idx + 1}</span>
            </div>
            <div class="test-body">
                <code>${tc.input}</code>
            </div>
        `;
        list.appendChild(div);
    });
}

// Set Offline Challenge by selectors
function loadSelectedChallenge() {
    const selected = OFFLINE_CHALLENGES.filter(c => c.topic === selectedTopic && c.difficulty === selectedDifficulty);
    if (selected.length > 0) {
        // Load first matching
        renderChallenge(selected[0]);
    } else {
        // Find any difficulty match
        const backup = OFFLINE_CHALLENGES.filter(c => c.difficulty === selectedDifficulty);
        if (backup.length > 0) {
            renderChallenge(backup[0]);
        } else {
            renderChallenge(OFFLINE_CHALLENGES[0]);
        }
    }
}

// 6. Custom AI Generation via Gemini API
async function generateAIChallenge() {
    const apiKey = localStorage.getItem("gemini_api_key");
    const isAr = localStorage.getItem('lang') === 'ar';
    const statusText = document.getElementById("engine-status-text");

    if (!apiKey) {
        showAPIKeyModal();
        return;
    }

    // Set UI loading state
    const generateBtn = document.getElementById("btn-generate");
    const originalText = generateBtn.innerHTML;
    generateBtn.disabled = true;
    generateBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> ${isAr ? 'جاري التوليد...' : 'Generating...'}`;

    if (statusText) statusText.textContent = isAr ? "جاري الاتصال بالذكاء الاصطناعي..." : "Connecting to Gemini AI...";

    const prompt = `You are a Python programming tutor. Generate a python coding exercise.
Topic: ${selectedTopic}
Difficulty: ${selectedDifficulty}
Language requirements: The title and description MUST be written in ${isAr ? 'Arabic (العربية)' : 'English'}.
Output format: Return ONLY a valid JSON string (no markdown ticks, no surrounding explanation) matching this exact format:
{
  "title": "A short descriptive title",
  "description": "Clear step-by-step instructions of what to write, example inputs, expected output, and constraints.",
  "starterCode": "def function_name(args):\\n    # Write your code here\\n    pass\\n",
  "testCases": [
    { "input": "function_name(val1)", "expected": "output1", "testScript": "assert function_name(val1) == output1" },
    { "input": "function_name(val2)", "expected": "output2", "testScript": "assert function_name(val2) == output2" }
  ],
  "hint": "A helpful educational tip for this exercise."
}`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            let errorText = response.statusText;
            try {
                const errJson = await response.json();
                if (errJson.error && errJson.error.message) {
                    errorText = errJson.error.message;
                }
            } catch(e) {}
            throw new Error(`HTTP ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        let responseText = data.candidates[0].content.parts[0].text.trim();
        
        // Clean markdown ticks if Gemini outputs them
        if (responseText.startsWith("```json")) {
            responseText = responseText.substring(7, responseText.length - 3).trim();
        } else if (responseText.startsWith("```")) {
            responseText = responseText.substring(3, responseText.length - 3).trim();
        }
        
        // Parse the generated challenge
        const challengeData = JSON.parse(responseText);
        challengeData.id = "ai_generated_" + Date.now();
        challengeData.topic = selectedTopic;
        challengeData.difficulty = selectedDifficulty;

        // Render generated challenge
        renderChallenge(challengeData);
        if (statusText) statusText.textContent = isAr ? "تم توليد التحدي بنجاح" : "AI Challenge Loaded!";
    } catch (err) {
        console.error("AI Generation Error:", err);
        alert((isAr ? "حدث خطأ أثناء الاتصال بـ Gemini API: " : "Failed to connect to Gemini API: ") + err.message);
    } finally {
        generateBtn.disabled = false;
        generateBtn.innerHTML = originalText;
        if (statusText && pyodideInstance) {
            statusText.textContent = isAr ? "محرك بايثون جاهز" : "Python Engine Online";
        }
    }
}

// 7. Code Running Logic
async function runUserCode() {
    clearConsole();
    showTab("console");

    if (!pyodideInstance) {
        logConsole("Python Engine is loading, please wait...", 'stderr');
        await initPyodide();
        if (!pyodideInstance) return;
    }

    const code = document.getElementById("code-editor-area").value;
    logConsole(">>> Running Python code...", "stdout");

    try {
        // Run code in WebAssembly
        await pyodideInstance.runPythonAsync(code);
        logConsole("\n>>> Program completed successfully.", "stdout");
    } catch (err) {
        logConsole(err.message, "stderr");
    }
}

// 8. Test Cases Submission/Validation Logic
async function submitUserCode() {
    clearConsole();
    showTab("tests");

    if (!currentChallenge) return;

    if (!pyodideInstance) {
        logConsole("Python Engine is loading, please wait...", 'stderr');
        await initPyodide();
        if (!pyodideInstance) return;
    }

    const userCode = document.getElementById("code-editor-area").value;
    const isAr = localStorage.getItem('lang') === 'ar';
    let allPassed = true;

    // Reset pending status
    resetTestCasesUI(currentChallenge.testCases);

    logConsole(">>> Validating solution against test cases...", "stdout");

    for (let i = 0; i < currentChallenge.testCases.length; i++) {
        const tc = currentChallenge.testCases[i];
        const statusItem = document.getElementById(`test-case-${i}`);
        const statusIcon = statusItem.querySelector(".test-status-icon");

        // Construct python assertion script
        // We run the user's code, then check if assertion passes
        const runScript = `
import json
import sys

# Reset variables
test_passed = False
error_msg = ""
actual_val = ""

try:
    # Execute user code
${userCode.split('\n').map(line => '    ' + line).join('\n')}

    # Run assertion
    ${tc.testScript}
    test_passed = True
except AssertionError:
    test_passed = False
    error_msg = "AssertionError"
except Exception as e:
    test_passed = False
    error_msg = f"{type(e).__name__}: {str(e)}"

print(json.dumps({"passed": test_passed, "error": error_msg}))
`;

        try {
            // Run assertion and capture standard output
            let outputJson = "";
            
            // Intercept outputs
            pyodideInstance.setStdout({
                batched: (text) => {
                    outputJson = text;
                }
            });

            await pyodideInstance.runPythonAsync(runScript);

            // Restore normal console output redirect
            pyodideInstance.setStdout({
                batched: (text) => logConsole(text, 'stdout')
            });

            const result = JSON.parse(outputJson);

            if (result.passed) {
                statusItem.className = "test-case-item passed";
                statusIcon.innerHTML = '<i class="fa-solid fa-circle-check" style="color: var(--success);"></i>';
                logConsole(`Test Case #${i + 1}: Passed ✅`, 'stdout');
            } else {
                allPassed = false;
                statusItem.className = "test-case-item failed";
                statusIcon.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color: var(--danger);"></i>';
                
                let failureInfo = `Test Case #${i + 1}: Failed ❌`;
                if (result.error === "AssertionError") {
                    failureInfo += ` (Expected value: ${tc.expected})`;
                } else {
                    failureInfo += ` (${result.error})`;
                }
                logConsole(failureInfo, 'stderr');
            }
        } catch (err) {
            allPassed = false;
            statusItem.className = "test-case-item failed";
            statusIcon.innerHTML = '<i class="fa-solid fa-circle-xmark" style="color: var(--danger);"></i>';
            logConsole(`Test Case #${i + 1} Error: ${err.message}`, 'stderr');
        }
    }

    if (allPassed) {
        logConsole("\n🎉 CONGRATULATIONS! All test cases passed!", "stdout");
        // Mark completion in local storage progress
        markChallengeComplete(currentChallenge.id);
    } else {
        logConsole("\n❌ Some test cases failed. Review your code and try again.", "stderr");
    }
}

// Mark challenge as complete
function markChallengeComplete(id) {
    try {
        let progress = JSON.parse(localStorage.getItem('pyai_progress')) || { python: [], ai: [], challenges: [] };
        if (!progress.challenges) progress.challenges = [];
        if (!progress.challenges.includes(id)) {
            progress.challenges.push(id);
            localStorage.setItem('pyai_progress', JSON.stringify(progress));
        }
    } catch(e) {
        console.error("Progress save failed:", e);
    }
}

// 9. AI Code Review Tutor Logic
async function askAICoach() {
    const apiKey = localStorage.getItem("gemini_api_key");
    const isAr = localStorage.getItem('lang') === 'ar';
    const coachTab = document.getElementById("ai-coach-output");

    if (!apiKey) {
        showAPIKeyModal();
        return;
    }

    if (!currentChallenge) return;

    showTab("ai");
    if (coachTab) {
        coachTab.innerHTML = `
            <div style="display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100%; padding: 2rem; color: var(--text-muted);">
                <i class="fa-solid fa-circle-notch fa-spin fa-2x" style="color: var(--accent); margin-bottom: 1rem;"></i>
                <p>${isAr ? 'يقوم المدرب الذكي بتحليل كودك الآن...' : 'AI Coach is analyzing your code...'}</p>
            </div>
        `;
    }

    const userCode = document.getElementById("code-editor-area").value;
    const prompt = `You are a Python programming mentor. Review the user's code for the challenge: "${currentChallenge.title[isAr ? 'ar' : 'en']}".
Challenge Description:
${currentChallenge.description[isAr ? 'ar' : 'en']}

User's Code:
\`\`\`python
${userCode}
\`\`\`

Provide feedback in ${isAr ? 'Arabic' : 'English'}. Include:
1. An overall score (e.g. 8/10).
2. Bug Analysis: Points that are incorrect or could lead to failures.
3. Clean Code & Optimizations: Suggestions to improve style (PEP 8) or time/space complexity.
4. Refactored Solution: A clean example of how they can write it.
Format your output using clean HTML structure (e.g., using <h3>, <p>, <ul>, <li>, <code> tags, and color styling classes where appropriate). Do not wrap in a markdown block.`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }]
            })
        });

        if (!response.ok) {
            let errorText = response.statusText;
            try {
                const errJson = await response.json();
                if (errJson.error && errJson.error.message) {
                    errorText = errJson.error.message;
                }
            } catch(e) {}
            throw new Error(`HTTP ${response.status} - ${errorText}`);
        }

        const data = await response.json();
        const feedbackHtml = data.candidates[0].content.parts[0].text;

        if (coachTab) {
            // Strip any accidental markdown blocks that Gemini might include
            let cleaned = feedbackHtml;
            if (cleaned.startsWith("```html")) {
                cleaned = cleaned.replace(/^```html/, "").replace(/```$/, "");
            } else if (cleaned.startsWith("```")) {
                cleaned = cleaned.replace(/^```/, "").replace(/```$/, "");
            }
            coachTab.innerHTML = `<div class="ai-feedback-container">${cleaned}</div>`;
        }
    } catch (err) {
        console.error("AI Coach Error:", err);
        if (coachTab) {
            coachTab.innerHTML = `
                <div style="padding: 2rem; color: var(--danger); text-align: center;">
                    <i class="fa-solid fa-triangle-exclamation fa-2x" style="margin-bottom: 1rem;"></i>
                    <p>${isAr ? 'حدث خطأ أثناء الاتصال بالمدرب الذكي: ' : 'Error contacting AI Coach: '}<br><code>${err.message}</code></p>
                </div>
            `;
        }
    }
}

// 10. Hint & Utilities
function showHint() {
    if (!currentChallenge) return;
    const isAr = localStorage.getItem('lang') === 'ar';
    const hintText = currentChallenge.hint[isAr ? 'ar' : 'en'] || currentChallenge.hint;
    
    // Clear and print to console
    showTab("console");
    logConsole(`💡 [Hint / تلميحة]: ${hintText}\n`, 'stdout');
}

function resetStarterCode() {
    if (!currentChallenge) return;
    const isAr = localStorage.getItem('lang') === 'ar';
    const confirmMsg = isAr ? "هل أنت متأكد أنك تريد إعادة كتابة الكود إلى الحالة البدئية؟" : "Are you sure you want to reset your code to the starter template?";
    if (confirm(confirmMsg)) {
        document.getElementById("code-editor-area").value = currentChallenge.starterCode;
        updateLineNumbers();
    }
}

function copyCodeToClipboard() {
    const code = document.getElementById("code-editor-area").value;
    const isAr = localStorage.getItem('lang') === 'ar';
    navigator.clipboard.writeText(code).then(() => {
        alert(isAr ? "تم نسخ الكود للحافظة!" : "Code copied to clipboard!");
    });
}

// 11. Gutter / Line Numbers Helper
function updateLineNumbers() {
    const editor = document.getElementById("code-editor-area");
    const gutter = document.getElementById("gutter-line-numbers");
    if (!editor || !gutter) return;

    const lines = editor.value.split("\n");
    const lineCount = lines.length;

    let lineNumbersHTML = "";
    for (let i = 1; i <= lineCount; i++) {
        lineNumbersHTML += `<div>${i}</div>`;
    }
    gutter.innerHTML = lineNumbersHTML;
}

// Synchronize gutter and textarea scrolling
function syncScroll() {
    const editor = document.getElementById("code-editor-area");
    const gutter = document.getElementById("gutter-line-numbers");
    if (editor && gutter) {
        gutter.scrollTop = editor.scrollTop;
    }
}

// 12. Workspace Tab Toggling
function showTab(tabId) {
    // Buttons
    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("active");
    });
    const activeBtn = document.getElementById(`tab-${tabId}-btn`);
    if (activeBtn) activeBtn.classList.add("active");

    // Panels
    document.querySelectorAll(".console-pane").forEach(panel => {
        panel.style.display = "none";
    });
    const activePanel = document.getElementById(`panel-${tabId}`);
    if (activePanel) activePanel.style.display = "block";
}

// 13. API Key Modal Handler
function showAPIKeyModal() {
    const modal = document.getElementById("api-key-modal");
    if (modal) {
        modal.style.display = "flex";
        const keyInput = document.getElementById("api-key-input");
        const savedKey = localStorage.getItem("gemini_api_key");
        if (keyInput && savedKey) {
            keyInput.value = savedKey;
        }
    }
}

function closeAPIKeyModal() {
    const modal = document.getElementById("api-key-modal");
    if (modal) modal.style.display = "none";
}

function saveAPIKey() {
    const keyInput = document.getElementById("api-key-input");
    const isAr = localStorage.getItem('lang') === 'ar';
    if (keyInput) {
        const val = keyInput.value.trim();
        if (val) {
            localStorage.setItem("gemini_api_key", val);
            alert(isAr ? "تم حفظ مفتاح API بنجاح!" : "Gemini API Key saved successfully!");
        } else {
            localStorage.removeItem("gemini_api_key");
            alert(isAr ? "تم إزالة مفتاح API." : "API Key cleared.");
        }
        closeAPIKeyModal();
    }
}

// 14. Document Loaded Binding
document.addEventListener("DOMContentLoaded", () => {
    // Selectors logic
    const topicSelect = document.getElementById("topic-select");
    const diffButtons = document.querySelectorAll(".diff-btn");

    if (topicSelect) {
        topicSelect.addEventListener("change", (e) => {
            selectedTopic = e.target.value;
            loadSelectedChallenge();
        });
    }

    diffButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            diffButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            selectedDifficulty = btn.getAttribute("data-diff");
            loadSelectedChallenge();
        });
    });

    // Editor Gutter key events
    const editor = document.getElementById("code-editor-area");
    if (editor) {
        editor.addEventListener("input", updateLineNumbers);
        editor.addEventListener("scroll", syncScroll);
        
        // Handle Tab character indentation
        editor.addEventListener("keydown", (e) => {
            if (e.key === "Tab") {
                e.preventDefault();
                const start = editor.selectionStart;
                const end = editor.selectionEnd;

                // set textarea value to: text before caret + 4 spaces + text after caret
                editor.value = editor.value.substring(0, start) + "    " + editor.value.substring(end);

                // put caret at right position
                editor.selectionStart = editor.selectionEnd = start + 4;
                updateLineNumbers();
            }
        });
    }

    // Modal listeners
    const modalClose = document.getElementById("modal-key-close");
    const modalSave = document.getElementById("modal-key-save");
    const modalCancel = document.querySelector(".modal-close-trigger");

    if (modalClose) modalClose.addEventListener("click", closeAPIKeyModal);
    if (modalSave) modalSave.addEventListener("click", saveAPIKey);
    if (modalCancel) modalCancel.addEventListener("click", closeAPIKeyModal);

    // Initializations
    initPyodide();
    loadSelectedChallenge();

    // Load API Key Settings link
    const keySettingsBtn = document.getElementById("btn-key-settings");
    if (keySettingsBtn) {
        keySettingsBtn.addEventListener("click", showAPIKeyModal);
    }
});
