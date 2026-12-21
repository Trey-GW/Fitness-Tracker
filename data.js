// Edit this file to add exercises or foods. No other file needs to change.
// Exercises: [name, where] where g = gym, h = home, b = both
const EX={
Legs:[['Hip thrust','b'],['Leg press','g'],['Leg curl','g'],['Leg extension','g'],['Squat','g'],['Romanian deadlift','g'],['Walking lunge','b'],['Goblet squat','b'],['Bodyweight squat','h']],
Glutes:[['Glute kickback machine','g'],['Hip abduction machine','g'],['Glute bridge','h'],['Donkey kick','h'],['Step-up','b']],
Back:[['Lat pulldown','g'],['Seated row','g'],['Chest-supported row','g'],['Assisted pull-up','g'],['Barbell row','g'],['Dumbbell row','b'],['Face pull','g'],['Superman','h']],
Biceps:[['Machine curl','g'],['Hammer curl','b'],['Dumbbell curl','b'],['Reverse curl','b'],['Cable curl','g']],
Chest:[['Chest press','g'],['Chest flies','g'],['Bench press','g'],['Incline dumbbell press','g'],['Push-up','h'],['Knee push-up','h']],
Triceps:[['Rope pushdown','g'],['Overhead tricep extension','b'],['Assisted dips','g'],['Close-grip push-up','h'],['Bench dip','h']],
Shoulders:[['Shoulder press','g'],['Lateral raise','b'],['Rear delt fly','g'],['Front raise','b'],['Pike push-up','h']],
Core:[['Sit-ups','h'],['Butterfly kicks','h'],['Leg circles','h'],['Plank','h'],['Dead bug','h'],['Bird dog','h'],['Cable crunch','g'],['Hanging knee raise','g'],['Russian twist','b']],
Cardio:[['Brisk walk','b'],['Bike ride','b'],['Jog','b'],['Incline treadmill walk','g'],['Dance video','h'],['Jump rope','h']],
Mobility:[['Stretching','h'],['Easy walk','h']]};

// Default week, Sunday first
const PLAN=[
{t:'Cardio',w:'Home',ex:['Brisk walk']},
{t:'Legs',w:'Gym',ex:['Hip thrust','Leg press','Leg curl','Leg extension']},
{t:'Light day',w:'Home',ex:['Easy walk']},
{t:'Back and biceps',w:'Gym',ex:['Lat pulldown','Seated row','Machine curl','Hammer curl']},
{t:'Chest, triceps, shoulders',w:'Gym',ex:['Chest press','Chest flies','Shoulder press','Rope pushdown']},
{t:'Core',w:'Home',ex:['Sit-ups','Butterfly kicks','Leg circles','Plank']},
{t:'Rest',w:'Rest',ex:[]}];

// Foods: Name/other names|serving|calories|protein g
const RAW=`Chicken breast/chicken|4 oz cooked|185|35
Chicken thigh|4 oz cooked|230|28
Ground turkey/turkey|4 oz cooked|210|26
Ground beef|4 oz cooked|240|28
Steak|4 oz cooked|250|29
Pork chop/pork|4 oz cooked|230|30
Bacon|1 slice|45|3
Sausage|1 link|180|9
Salmon|4 oz cooked|235|25
Tuna|1 can|130|28
Tilapia/fish|4 oz cooked|145|30
Shrimp|4 oz cooked|120|23
Egg|1 large|75|6
Egg whites/egg white|3 whites|50|10
Tofu|4 oz|90|10
Deli turkey|3 oz|90|15
Greek yogurt|3/4 cup|130|17
Yogurt|1 cup|150|8
Cottage cheese|1/2 cup|90|12
Milk|1 cup|120|8
Almond milk|1 cup|40|1
Cheese|1 oz|110|7
String cheese|1 stick|80|7
Protein shake|1 scoop with water|130|25
Protein bar|1 bar|200|20
White rice/rice|1 cup cooked|205|4
Brown rice|1 cup cooked|215|5
Pasta/spaghetti/noodles|1 cup cooked|220|8
Quinoa|1 cup cooked|220|8
Potato|1 medium|160|4
Sweet potato|1 medium|110|2
Oatmeal/oats|1 cup cooked|150|5
Cereal|1 cup|150|3
Granola|1/2 cup|210|5
Bread/toast|1 slice|80|3
Bagel|1 bagel|270|10
Tortilla|1 medium|140|4
Pancake|1 pancake|110|3
Fries|medium order|320|4
Chips|1 oz|150|2
Popcorn|3 cups|95|3
Crackers|5 crackers|80|1
Rice cake|1 cake|35|1
Black beans/beans|1/2 cup|110|7
Chickpeas|1/2 cup|135|7
Lentils|1/2 cup cooked|115|9
Hummus|2 tbsp|70|2
Banana|1 medium|105|1
Apple|1 medium|95|0
Orange|1 medium|65|1
Berries/strawberries/blueberries|1 cup|70|1
Grapes|1 cup|100|1
Watermelon|1 cup|45|1
Mango|1 cup|100|1
Pineapple|1 cup|80|1
Raisins|1/4 cup|110|1
Avocado|1/2 fruit|120|1
Broccoli|1 cup|55|4
Spinach|2 cups raw|15|2
Green beans|1 cup|35|2
Carrots|1 cup|50|1
Salad/salad greens|2 cups|20|1
Bell pepper/peppers|1 medium|30|1
Corn|1 cup|130|5
Cucumber|1 cup|15|1
Tomato|1 medium|25|1
Mixed vegetables/vegetables/veggies|1 cup|70|3
Peanut butter|2 tbsp|190|7
Almonds/nuts|1 oz|165|6
Olive oil/oil|1 tbsp|120|0
Butter|1 tbsp|100|0
Mayo|1 tbsp|90|0
Salad dressing/dressing|2 tbsp|120|0
Chia seeds|1 tbsp|60|2
Pizza|1 slice|285|12
Cheeseburger/burger|1 burger|450|25
Chicken sandwich/sandwich|1 sandwich|400|25
Taco|1 taco|210|10
Burrito|1 burrito|500|20
Chicken nuggets/nuggets|6 pieces|280|14
Chicken wings/wings|4 wings|360|28
Sushi|6 pieces|250|9
Mac and cheese|1 cup|380|14
Soup|1 cup|120|6
Lasagna|1 piece|370|20
Fried rice|1 cup|240|6
Cookie|1 cookie|160|2
Brownie|1 brownie|230|3
Ice cream|1/2 cup|140|2
Chocolate|1 oz|150|2
Donut|1 donut|250|3
Cake|1 slice|350|4
Candy bar|1 bar|230|3
Jam/jelly|1 tbsp|50|0
Honey|1 tbsp|60|0
Soda|12 oz can|140|0
Juice|1 cup|110|1
Coffee|1 cup|5|0
Latte|16 oz|190|12
Beer|12 oz|150|2
Wine|5 oz|125|0
Sports drink|20 oz|130|0
Smoothie|16 oz|250|5
Energy drink|1 can|110|0`;
