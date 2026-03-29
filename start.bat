@echo off
echo ========================================
echo   铭泽的空间 - 启动脚本
echo ========================================
echo.

REM 检查 node_modules 是否存在
if not exist "node_modules" (
    echo [1/3] 正在安装依赖...
    call npm install
    if errorlevel 1 (
        echo.
        echo 错误：依赖安装失败！
        echo 请确保已安装 Node.js 和 npm
        pause
        exit /b 1
    )
) else (
    echo [1/3] 依赖已安装
)

REM 检查 .env 文件
if not exist ".env" (
    echo.
    echo [2/3] 创建环境变量配置...
    echo 警告：.env 文件不存在，请复制 .env.example 并填写配置
    echo.
    echo 按任意键继续...
    pause > nul
) else (
    echo [2/3] 环境变量配置已就绪
)

REM 启动服务器
echo.
echo [3/3] 正在启动服务器...
echo.
echo ========================================
echo   服务器即将启动
echo   访问地址：http://localhost:3000
echo   按 Ctrl+C 可停止服务器
echo ========================================
echo.

call npm start

pause
