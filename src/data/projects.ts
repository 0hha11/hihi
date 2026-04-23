import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: '基础语法入门',
    description: '学习Python的基础语法，包括变量、数据类型和运算符',
    difficulty: 'beginner',
    sections: [
      {
        id: '1-1',
        title: '变量与数据类型',
        content: `
# 变量与数据类型

在Python中，变量不需要声明类型，直接赋值即可：

\`\`\`python
name = "Python"
age = 30
pi = 3.14
is_valid = True
\`\`\`

## 常见数据类型
- **字符串(str)**: 文本数据
- **整数(int)**: 整数
- **浮点数(float)**: 小数
- **布尔值(bool)**: True/False
- **列表(list)**: 有序集合
`,
        exercises: [
          {
            id: 'ex1-1',
            type: 'code',
            question: '定义一个变量name，值为你的名字',
            starterCode: '# 在这里写代码\n',
            solution: 'name = "你的名字"',
            correctAnswer: 'name = "你的名字"'
          },
          {
            id: 'ex1-2',
            type: 'choice',
            question: 'Python中布尔类型的正确写法是？',
            options: {
              A: 'true',
              B: 'TRUE',
              C: 'True',
              D: 'Bool'
            },
            correctAnswer: 'C'
          }
        ]
      },
      {
        id: '1-2',
        title: '基本运算符',
        content: `
# 基本运算符

## 算术运算符
\`\`\`python
a + b  # 加法
a - b  # 减法
a * b  # 乘法
a / b  # 除法
a // b # 整除
a % b  # 取余
a ** b # 幂运算
\`\`\`

## 比较运算符
\`\`\`python
a == b # 等于
a != b # 不等于
a > b  # 大于
a < b  # 小于
\`\`\`
`,
        exercises: [
          {
            id: 'ex1-3',
            type: 'code',
            question: '计算2的10次方',
            starterCode: 'result = \nprint(result)',
            solution: 'result = 2 ** 10\nprint(result)',
            correctAnswer: 'result = 2 ** 10'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: 'Python中如何定义变量？',
          options: {
            A: 'var x = 5',
            B: 'int x = 5',
            C: 'x = 5',
            D: 'let x = 5'
          },
          correctAnswer: 'C',
          points: 25
        },
        {
          id: 'q2',
          type: 'code',
          question: '编写代码计算3 + 5并打印结果',
          starterCode: '',
          correctAnswer: 'print(3 + 5)',
          points: 25
        },
        {
          id: 'q3',
          type: 'choice',
          question: 'Python中表示"不等于"的运算符是？',
          options: {
            A: '<>',
            B: '!=',
            C: 'not =',
            D: '≠'
          },
          correctAnswer: 'B',
          points: 25
        },
        {
          id: 'q4',
          type: 'code',
          question: '定义一个字符串变量greeting，值为"Hello World"',
          starterCode: '',
          correctAnswer: 'greeting = "Hello World"',
          points: 25
        }
      ]
    }
  },
  {
    id: 2,
    title: '控制流程',
    description: '学习条件语句、循环和函数',
    difficulty: 'beginner',
    sections: [
      {
        id: '2-1',
        title: '条件语句',
        content: `
# 条件语句

## if 语句
\`\`\`python
if condition:
    # 执行代码
elif another_condition:
    # 执行代码
else:
    # 执行代码
\`\`\`
`,
        exercises: [
          {
            id: 'ex2-1',
            type: 'code',
            question: '写一个if语句，如果x大于10则打印"大于10"',
            starterCode: 'x = 15\n# 在这里写代码\n',
            solution: 'x = 15\nif x > 10:\n    print("大于10")',
            correctAnswer: 'if x > 10:\n    print("大于10")'
          }
        ]
      },
      {
        id: '2-2',
        title: '循环',
        content: `
# 循环

## for 循环
\`\`\`python
for i in range(5):
    print(i)
\`\`\`

## while 循环
\`\`\`python
count = 0
while count < 5:
    print(count)
    count += 1
\`\`\`
`,
        exercises: [
          {
            id: 'ex2-2',
            type: 'code',
            question: '使用for循环打印1到5的数字',
            starterCode: '# 在这里写代码\n',
            solution: 'for i in range(1, 6):\n    print(i)',
            correctAnswer: 'for i in range(1, 6):\n    print(i)'
          }
        ]
      },
      {
        id: '2-3',
        title: '函数',
        content: `
# 函数

## 定义函数
\`\`\`python
def greet(name):
    return f"Hello, {name}!"
\`\`\`
`,
        exercises: [
          {
            id: 'ex2-3',
            type: 'code',
            question: '定义一个函数add，接收两个参数并返回它们的和',
            starterCode: '# 在这里写代码\n',
            solution: 'def add(a, b):\n    return a + b',
            correctAnswer: 'def add(a, b):\n    return a + b'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: 'Python中用于定义函数的关键字是？',
          options: {
            A: 'function',
            B: 'def',
            C: 'func',
            D: 'fn'
          },
          correctAnswer: 'B',
          points: 20
        },
        {
          id: 'q2',
          type: 'code',
          question: '写一个函数，判断一个数是否是偶数',
          starterCode: 'def is_even(n):\n    # 在这里写代码\n',
          correctAnswer: 'def is_even(n):\n    return n % 2 == 0',
          points: 40
        },
        {
          id: 'q3',
          type: 'choice',
          question: '哪个循环用于遍历序列？',
          options: {
            A: 'do-while',
            B: 'while',
            C: 'for',
            D: 'repeat'
          },
          correctAnswer: 'C',
          points: 20
        },
        {
          id: 'q4',
          type: 'code',
          question: '用for循环计算1到10的和',
          starterCode: 'total = 0\n# 在这里写代码\nprint(total)',
          correctAnswer: 'total = 0\nfor i in range(1, 11):\n    total += i\nprint(total)',
          points: 20
        }
      ]
    }
  },
  {
    id: 3,
    title: '数据结构',
    description: '学习列表、字典、元组和集合',
    difficulty: 'beginner',
    sections: [
      {
        id: '3-1',
        title: '列表',
        content: `
# 列表

## 创建列表
\`\`\`python
numbers = [1, 2, 3, 4, 5]
fruits = ['apple', 'banana', 'orange']
\`\`\`

## 常用操作
\`\`\`python
# 添加元素
fruits.append('grape')

# 访问元素
print(fruits[0])

# 切片
print(fruits[1:3])
\`\`\`
`,
        exercises: [
          {
            id: 'ex3-1',
            type: 'code',
            question: '创建一个包含1-5的列表，然后在末尾添加6',
            starterCode: '# 在这里写代码\n',
            solution: 'nums = [1, 2, 3, 4, 5]\nnums.append(6)',
            correctAnswer: 'nums = [1, 2, 3, 4, 5]\nnums.append(6)'
          }
        ]
      },
      {
        id: '3-2',
        title: '字典',
        content: `
# 字典

## 创建字典
\`\`\`python
person = {
    'name': 'Alice',
    'age': 25,
    'city': 'Beijing'
}
\`\`\`

## 访问值
\`\`\`python
print(person['name'])
print(person.get('age'))
\`\`\`
`,
        exercises: [
          {
            id: 'ex3-2',
            type: 'code',
            question: '创建一个字典，包含name和age两个键',
            starterCode: '# 在这里写代码\n',
            solution: 'person = {"name": "张三", "age": 20}',
            correctAnswer: 'person = {"name": "张三", "age": 20}'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: '列表使用什么括号？',
          options: {
            A: '()',
            B: '[]',
            C: '{}',
            D: '<>'
          },
          correctAnswer: 'B',
          points: 25
        },
        {
          id: 'q2',
          type: 'code',
          question: '创建一个字典并添加一个键值对',
          starterCode: '',
          correctAnswer: 'data = {}\ndata["key"] = "value"',
          points: 25
        },
        {
          id: 'q3',
          type: 'choice',
          question: '如何向列表添加元素？',
          options: {
            A: 'list.add()',
            B: 'list.append()',
            C: 'list.insert()',
            D: 'list.push()'
          },
          correctAnswer: 'B',
          points: 25
        },
        {
          id: 'q4',
          type: 'code',
            question: '创建一个列表[1,2,3]并获取第一个元素',
          starterCode: '',
          correctAnswer: 'nums = [1, 2, 3]\nfirst = nums[0]',
          points: 25
        }
      ]
    }
  },
  {
    id: 4,
    title: '面向对象编程',
    description: '学习类、对象、继承和多态',
    difficulty: 'intermediate',
    sections: [
      {
        id: '4-1',
        title: '类与对象',
        content: `
# 类与对象

## 定义类
\`\`\`python
class Dog:
    def __init__(self, name, age):
        self.name = name
        self.age = age
    
    def bark(self):
        return "Woof!"
\`\`\`

## 创建对象
\`\`\`python
my_dog = Dog("Buddy", 3)
print(my_dog.name)
print(my_dog.bark())
\`\`\`
`,
        exercises: [
          {
            id: 'ex4-1',
            type: 'code',
            question: '定义一个Person类，有name和age属性',
            starterCode: '# 在这里写代码\n',
            solution: 'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age',
            correctAnswer: 'class Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age'
          }
        ]
      },
      {
        id: '4-2',
        title: '继承',
        content: `
# 继承

\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        pass

class Cat(Animal):
    def speak(self):
        return "Meow!"
\`\`\`
`,
        exercises: [
          {
            id: 'ex4-2',
            type: 'code',
            question: '创建一个继承自Animal的Bird类',
            starterCode: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\n# 在这里写代码\n',
            solution: 'class Animal:\n    def __init__(self, name):\n        self.name = name\n\nclass Bird(Animal):\n    def speak(self):\n        return "Tweet!"',
            correctAnswer: 'class Bird(Animal):\n    def speak(self):\n        return "Tweet!"'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: 'Python中定义类的关键字是？',
          options: {
            A: 'object',
            B: 'class',
            C: 'struct',
            D: 'type'
          },
          correctAnswer: 'B',
          points: 25
        },
        {
          id: 'q2',
          type: 'code',
            question: '定义一个简单的类，包含一个方法',
          starterCode: '',
            correctAnswer: 'class MyClass:\n    def hello(self):\n        return "Hello"',
          points: 25
        },
        {
          id: 'q3',
          type: 'choice',
          question: '构造方法的名字是？',
          options: {
            A: 'constructor',
            B: 'init',
            C: '__init__',
            D: 'new'
          },
          correctAnswer: 'C',
          points: 25
        },
        {
          id: 'q4',
          type: 'code',
            question: '创建一个类的实例',
          starterCode: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\n# 在这里写代码\n',
          correctAnswer: 'class Person:\n    def __init__(self, name):\n        self.name = name\n\np = Person("Alice")',
          points: 25
        }
      ]
    }
  },
  {
    id: 5,
    title: '文件操作',
    description: '学习文件读写和异常处理',
    difficulty: 'intermediate',
    sections: [
      {
        id: '5-1',
        title: '文件读写',
        content: `
# 文件读写

## 读取文件
\`\`\`python
with open('file.txt', 'r') as f:
    content = f.read()
\`\`\`

## 写入文件
\`\`\`python
with open('file.txt', 'w') as f:
    f.write('Hello World')
\`\`\`
`,
        exercises: [
          {
            id: 'ex5-1',
            type: 'code',
            question: '写一段代码打开文件并读取内容',
            starterCode: '# 在这里写代码\n',
            solution: "with open('test.txt', 'r') as f:\n    content = f.read()",
            correctAnswer: "with open('test.txt', 'r') as f:\n    content = f.read()"
          }
        ]
      },
      {
        id: '5-2',
        title: '异常处理',
        content: `
# 异常处理

\`\`\`python
try:
    result = 10 / 0
except ZeroDivisionError:
    print("不能除以零")
except Exception as e:
    print(f"出错了: {e}")
else:
    print("没有异常")
finally:
    print("总是执行")
\`\`\`
`,
        exercises: [
          {
            id: 'ex5-2',
            type: 'code',
            question: '使用try-except捕获可能的异常',
            starterCode: '# 在这里写代码\n',
            solution: 'try:\n    x = int(input())\nexcept ValueError:\n    print("请输入数字")',
            correctAnswer: 'try:\n    x = int(input())\nexcept ValueError:\n    print("请输入数字")'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: '用于处理异常的关键字是？',
          options: {
            A: 'catch',
            B: 'try',
            C: 'except',
            D: 'try-except'
          },
          correctAnswer: 'D',
          points: 25
        },
        {
          id: 'q2',
          type: 'code',
            question: '写一个try-except块处理除零错误',
          starterCode: '',
          correctAnswer: 'try:\n    1 / 0\nexcept ZeroDivisionError:\n    print("除零错误")',
          points: 25
        },
        {
          id: 'q3',
          type: 'choice',
            question: '打开文件推荐使用什么语句？',
          options: {
            A: 'open()',
            B: 'with open()',
            C: 'file()',
            D: 'read()'
          },
          correctAnswer: 'B',
          points: 25
        },
        {
          id: 'q4',
          type: 'code',
            question: '写代码向文件写入一行文本',
          starterCode: '',
          correctAnswer: "with open('output.txt', 'w') as f:\n    f.write('Hello')",
          points: 25
        }
      ]
    }
  },
  {
    id: 6,
    title: '正则表达式',
    description: '学习模式匹配和文本处理',
    difficulty: 'intermediate',
    sections: [
      {
        id: '6-1',
        title: '正则基础',
        content: `
# 正则表达式

\`\`\`python
import re

# 匹配
pattern = r'\\d+'  # 匹配数字
text = 'abc 123 def 456'
matches = re.findall(pattern, text)
\`\`\`
`,
        exercises: [
          {
            id: 'ex6-1',
            type: 'code',
            question: '用正则表达式匹配字符串中的所有数字',
            starterCode: 'import re\ntext = "abc 123 def 456"\n# 在这里写代码\n',
            solution: 'import re\ntext = "abc 123 def 456"\nresult = re.findall(r"\\d+", text)',
            correctAnswer: 'result = re.findall(r"\\d+", text)'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: '正则表达式模块是？',
          options: {
            A: 'regex',
            B: 're',
            C: 'regular',
            D: 'pattern'
          },
          correctAnswer: 'B',
          points: 30
        },
        {
          id: 'q2',
          type: 'code',
            question: '导入re模块并写一个简单的匹配',
          starterCode: '',
          correctAnswer: 'import re\nre.search(r"test", "this is a test")',
          points: 40
        },
        {
          id: 'q3',
          type: 'choice',
          question: '\\d表示匹配什么？',
          options: {
            A: '字母',
            B: '数字',
            C: '空白',
            D: '任意字符'
          },
          correctAnswer: 'B',
          points: 30
        }
      ]
    }
  },
  {
    id: 7,
    title: 'Web开发基础',
    description: '学习Flask入门',
    difficulty: 'intermediate',
    sections: [
      {
        id: '7-1',
        title: 'Flask入门',
        content: `
# Flask入门

## 简单应用
\`\`\`python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return "Hello World!"

if __name__ == '__main__':
    app.run(debug=True)
\`\`\`
`,
        exercises: [
          {
            id: 'ex7-1',
            type: 'code',
            question: '创建一个最简单的Flask应用',
            starterCode: '# 在这里写代码\n',
            solution: 'from flask import Flask\napp = Flask(__name__)\n\n@app.route("/")\ndef home():\n    return "Welcome!"',
            correctAnswer: 'from flask import Flask\napp = Flask(__name__)'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: '创建Flask应用需要？',
          options: {
            A: 'Flask()',
            B: 'App()',
            C: 'WebApp()',
            D: 'Application()'
          },
          correctAnswer: 'A',
          points: 35
        },
        {
          id: 'q2',
          type: 'code',
            question: '写一个简单的Flask路由',
          starterCode: '',
          correctAnswer: '@app.route("/about")\ndef about():\n    return "About Page"',
          points: 35
        },
        {
          id: 'q3',
          type: 'choice',
          question: '用于定义路由的装饰器是？',
          options: {
            A: '@route',
            B: '@app.route',
            C: '@url',
            D: '@path'
          },
          correctAnswer: 'B',
          points: 30
        }
      ]
    }
  },
  {
    id: 8,
    title: '数据处理',
    description: '学习NumPy和Pandas基础',
    difficulty: 'advanced',
    sections: [
      {
        id: '8-1',
        title: 'NumPy基础',
        content: `
# NumPy基础

\`\`\`python
import numpy as np

# 创建数组
arr = np.array([1, 2, 3, 4, 5])

# 数组运算
arr2 = arr * 2
\`\`\`
`,
        exercises: [
          {
            id: 'ex8-1',
            type: 'code',
            question: '创建一个NumPy数组并进行简单运算',
            starterCode: 'import numpy as np\n# 在这里写代码\n',
            solution: 'import numpy as np\narr = np.array([1, 2, 3])\nresult = arr + 1',
            correctAnswer: 'arr = np.array([1, 2, 3])'
          }
        ]
      },
      {
        id: '8-2',
        title: 'Pandas基础',
        content: `
# Pandas基础

\`\`\`python
import pandas as pd

# 创建DataFrame
data = {'name': ['Alice', 'Bob'], 'age': [25, 30]}
df = pd.DataFrame(data)
\`\`\`
`,
        exercises: [
          {
            id: 'ex8-2',
            type: 'code',
            question: '创建一个简单的Pandas DataFrame',
            starterCode: 'import pandas as pd\n# 在这里写代码\n',
            solution: 'import pandas as pd\ndata = {"col1": [1, 2], "col2": [3, 4]}\ndf = pd.DataFrame(data)',
            correctAnswer: 'df = pd.DataFrame(data)'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: 'NumPy的常用导入方式是？',
          options: {
            A: 'import numpy',
            B: 'import numpy as np',
            C: 'from numpy import *',
            D: 'import np'
          },
          correctAnswer: 'B',
          points: 25
        },
        {
          id: 'q2',
          type: 'code',
            question: '创建一个NumPy数组',
          starterCode: 'import numpy as np\n',
          correctAnswer: 'import numpy as np\narr = np.array([1, 2, 3])',
          points: 25
        },
        {
          id: 'q3',
          type: 'choice',
          question: 'Pandas的表格数据结构叫什么？',
          options: {
            A: 'Array',
            B: 'Table',
            C: 'DataFrame',
            D: 'List'
          },
          correctAnswer: 'C',
          points: 25
        },
        {
          id: 'q4',
          type: 'code',
            question: '导入pandas并创建一个简单的DataFrame',
          starterCode: '',
          correctAnswer: 'import pandas as pd\ndf = pd.DataFrame({"a": [1, 2]})',
          points: 25
        }
      ]
    }
  },
  {
    id: 9,
    title: '数据可视化',
    description: '学习Matplotlib和Seaborn',
    difficulty: 'advanced',
    sections: [
      {
        id: '9-1',
        title: 'Matplotlib基础',
        content: `
# Matplotlib基础

\`\`\`python
import matplotlib.pyplot as plt

x = [1, 2, 3, 4, 5]
y = [1, 4, 9, 16, 25]

plt.plot(x, y)
plt.title('简单折线图')
plt.show()
\`\`\`
`,
        exercises: [
          {
            id: 'ex9-1',
            type: 'code',
            question: '用Matplotlib画一个简单的折线图',
            starterCode: 'import matplotlib.pyplot as plt\n# 在这里写代码\n',
            solution: 'import matplotlib.pyplot as plt\nx = [1, 2, 3]\ny = [10, 20, 30]\nplt.plot(x, y)\nplt.show()',
            correctAnswer: 'plt.plot(x, y)'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 30,
      questions: [
        {
          id: 'q1',
          type: 'choice',
          question: 'Matplotlib.pyplot常用导入为？',
          options: {
            A: 'import matplotlib',
            B: 'import matplotlib.pyplot as plt',
            C: 'import pyplot',
            D: 'import plt'
          },
          correctAnswer: 'B',
          points: 30
        },
        {
          id: 'q2',
          type: 'code',
            question: '写一个简单的绘图代码',
          starterCode: 'import matplotlib.pyplot as plt\n',
          correctAnswer: 'import matplotlib.pyplot as plt\nplt.plot([1, 2, 3])\nplt.show()',
          points: 40
        },
        {
          id: 'q3',
          type: 'choice',
            question: '用于显示图形的函数是？',
          options: {
            A: 'plt.display()',
            B: 'plt.show()',
            C: 'plt.draw()',
            D: 'plt.plot()'
          },
          correctAnswer: 'B',
          points: 30
        }
      ]
    }
  },
  {
    id: 10,
    title: '实战项目',
    description: '综合应用开发',
    difficulty: 'advanced',
    sections: [
      {
        id: '10-1',
        title: '项目规划',
        content: `
# 实战项目

让我们创建一个简单的待办事项应用。

## 功能规划
1. 添加任务
2. 查看任务列表
3. 标记完成
4. 删除任务
`,
        exercises: [
          {
            id: 'ex10-1',
            type: 'code',
            question: '设计一个Task类',
            starterCode: '# 在这里写代码\n',
            solution: 'class Task:\n    def __init__(self, description):\n        self.description = description\n        self.completed = False',
            correctAnswer: 'class Task:\n    def __init__(self, description):\n        self.description = description\n        self.completed = False'
          }
        ]
      },
      {
        id: '10-2',
        title: '实现功能',
        content: `
# 实现功能

\`\`\`python
class TodoList:
    def __init__(self):
        self.tasks = []
    
    def add_task(self, desc):
        self.tasks.append(Task(desc))
\`\`\`
`,
        exercises: [
          {
            id: 'ex10-2',
            type: 'code',
            question: '实现一个简单的TodoList类',
            starterCode: '# 在这里写代码\n',
            solution: 'class TodoList:\n    def __init__(self):\n        self.tasks = []\n    \n    def add(self, task):\n        self.tasks.append(task)',
            correctAnswer: 'class TodoList:\n    def __init__(self):\n        self.tasks = []'
          }
        ]
      }
    ],
    exam: {
      passScore: 60,
      timeLimit: 45,
      questions: [
        {
          id: 'q1',
          type: 'code',
            question: '创建一个完整的待办事项应用的核心类',
          starterCode: '',
          correctAnswer: 'class TodoApp:\n    def __init__(self):\n        self.todos = []\n    \n    def add_todo(self, text):\n        self.todos.append({"text": text, "done": False})\n    \n    def mark_done(self, index):\n        if index < len(self.todos):\n            self.todos[index]["done"] = True',
          points: 50
        },
        {
          id: 'q2',
          type: 'code',
            question: '为应用添加一个展示所有待办的方法',
          starterCode: '',
          correctAnswer: 'def show_todos(todos):\n    for i, todo in enumerate(todos):\n        status = "✓" if todo["done"] else "○"\n        print(f"{i+1}. [{status}] {todo["text"]}")',
          points: 50
        }
      ]
    }
  }
];
