const fs = require('fs');
const path = require('path');

function renameFilesByCreationDate() {
  const directory = process.cwd(); // текущая рабочая директория, откуда запускают скрипт
  const scriptName = path.basename(__filename); 
  
  fs.readdir(directory, (err, files) => {
    if (err) {
      console.error('Ошибка чтения директории:', err);
      return;
    }

    // фильтруем только файлы
    files = files.filter(file => {
      const fullPath = path.join(directory, file);
      return fs.statSync(fullPath).isFile() && file !== scriptName;;
    });

    // сортируем файлы по времени создания (birthtime)
    files.sort((a, b) => {
      const aTime = fs.statSync(path.join(directory, a)).birthtime;
      const bTime = fs.statSync(path.join(directory, b)).birthtime;
      return aTime - bTime;
    });

    // переименование файлов в порядке даты создания
    files.forEach((file, index) => {
      const ext = path.extname(file);
      const oldPath = path.join(directory, file);
      const newPath = path.join(directory, `${index + 1}${ext}`);

      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          console.error(`Ошибка при переименовании ${file}:`, err);
        } else {
          console.log(`Файл ${file} переименован в ${index + 1}${ext}`);
        }
      });
    });
  });
}

// Запускаем функцию
renameFilesByCreationDate();
