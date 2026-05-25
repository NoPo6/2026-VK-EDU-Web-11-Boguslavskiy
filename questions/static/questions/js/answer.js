$('.correct-checkbox').change(function() {
    const $cb = $(this);
    const isChecked = $cb.is(':checked');
    $.post('/api/mark-correct/', JSON.stringify({
        question_id: $cb.data('question'),
        answer_id: $cb.data('answer')
    }))

    .done(data => {
        if (data.success) {
            $('.correct-checkbox').prop('checked', false);

            if (data.correct_answer_id) {
                $('.correct-checkbox[data-answer="' + data.correct_answer_id + '"]').prop('checked', true);
            }
        } else {
            $cb.prop('checked', !isChecked);
            alert(data.error || 'Ошибка');
        }
    })

    .fail(xhr => {
        $cb.prop('checked', !isChecked);
        alert(xhr.status === 403 ? 'Только автор вопроса' : 'Ошибка');
    });
}); 