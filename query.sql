select
    work_email as email,
    'Hana1234' as password
from
    hr_employee
where
    system_status = 'active'
    and active = true
    and work_email is not null
    order by work_email;

update hr_employee
set
    password_hash = '$pbkdf2-sha512$600000$j7HWuldqLQXA.J8zJiQkpA$0b6vrM4xmSLjjW0DTse0xPGEp5x2Ss9WcQ5gx3gS.Rw31iNq81kOJJUznX0EbNB7jFVMWUlFFm1L/yvbyDIUJg',
    auto_attendance = false
where
    system_status = 'active'
    and active = true;

delete from hr_attendance
where
    date (check_in) = '2026-05-08'
    or date (check_out) = '2026-05-08';

delete from resource_calendar_leaves
where
    date (date_from) <= '2026-05-08'
    and date (date_to) >= '2026-05-08';

update hr_attendance_roster
set
    duty_type = 'attendance',
    leave_slot = null
where
    duty_date = '2026-05-08'
    and duty_type != 'attendance';

delete from hr_leave
where
    date (request_date_from) <= '2026-05-08'
    and date (request_date_to) >= '2026-05-08';

update hr_attendance_roster
set
    check_in = null,
    check_out = null
where
    check_in > '2026-05-08'
    or check_out > '2026-05-08';