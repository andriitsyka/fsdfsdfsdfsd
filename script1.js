const gulp = require('gulp');

function html() {
    return gulp.src('app/**/*.html')
        .pipe(gulp.dest('public'));
}

function css() {
    return gulp.src('app/css/**/*.css')
        .pipe(gulp.dest('public/css'));
}

function js() {
    return gulp.src('app/js/**/*.js')
        .pipe(gulp.dest('public/js'));
}

exports.default = gulp.parallel(html, css, js);