const fs = require('fs');
const path = require('path');

function renameFilesSequentially(directory) {
  fs.readdir(directory, (err, files) => {
    if (err) {
      console.error('Ошибка чтения директории:', err);
      return;
    }

    // Фильтруем только файлы, исключая папки
    files = files.filter(file => {
      const fullPath = path.join(directory, file);
      return fs.statSync(fullPath).isFile();
    });

    files.forEach((file, index) => {
      const ext = path.extname(file); // расширение файла
      const oldPath = path.join(directory, file);
      const newPath = path.join(directory, (index + 1) + ext);

      fs.rename(oldPath, newPath, (err) => {
        if (err) {
          console.error(`Ошибка при переименовании ${file}:`, err);
        } else {
          console.log(`Файл ${file} переименован в ${(index + 1) + ext}`);
        }
      });
    });
  });
}

// Пример использования: укажите путь к вашей папке
renameFilesSequentially('C:/Users/adfla/Desktop/video/compressed');
