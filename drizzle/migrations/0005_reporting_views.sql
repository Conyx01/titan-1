-- Member Demographics View
CREATE OR REPLACE VIEW member_demographics AS
SELECT 
    age_group,
    gender,
    COUNT(*) as total_members,
    COUNT(CASE WHEN status = 'member' THEN 1 END) as active_members,
    COUNT(CASE WHEN status = 'visitor' THEN 1 END) as visitors,
    COUNT(CASE WHEN status = 'inactive' THEN 1 END) as inactive_members,
    COUNT(CASE WHEN baptism_status = true THEN 1 END) as baptized_members
FROM member
GROUP BY age_group, gender;

-- Attendance Trends View
CREATE OR REPLACE VIEW attendance_trends AS
SELECT 
    a.date,
    a.week_number,
    a.month,
    a.year,
    s.type as service_type,
    a.total_count,
    a.men_count,
    a.women_count,
    a.youth_count,
    a.children_count
FROM attendance a
JOIN service s ON a.service_id = s.id;

-- Cell Group Participation View
CREATE OR REPLACE VIEW cell_group_participation AS
SELECT 
    cg.id as cell_group_id,
    cg.name as cell_group_name,
    COUNT(m.id) as total_members,
    COUNT(CASE WHEN m.status = 'member' THEN 1 END) as active_members,
    COUNT(CASE WHEN m.status = 'visitor' THEN 1 END) as visitors,
    COUNT(CASE WHEN m.age_group = 'children' THEN 1 END) as children_count,
    COUNT(CASE WHEN m.age_group = 'youth' THEN 1 END) as youth_count,
    COUNT(CASE WHEN m.age_group = 'adult' THEN 1 END) as adult_count,
    COUNT(CASE WHEN m.age_group = 'elder' THEN 1 END) as elder_count
FROM cell_group cg
LEFT JOIN member m ON m.cell_group_id = cg.id
GROUP BY cg.id, cg.name;

-- Ministry Involvement View
CREATE OR REPLACE VIEW ministry_involvement AS
SELECT 
    m.id as ministry_id,
    m.name as ministry_name,
    COUNT(DISTINCT member.id) as total_members,
    COUNT(DISTINCT CASE WHEN member.status = 'member' THEN member.id END) as active_members,
    COUNT(DISTINCT CASE WHEN lr.role_type = 'ministry_leader' AND lr.status = 'active' THEN lr.member_id END) as active_leaders
FROM ministry m
LEFT JOIN member ON member.ministry_id = m.id
LEFT JOIN leadership_role lr ON lr.entity_id = m.id AND lr.entity_type = 'ministry'
GROUP BY m.id, m.name;

-- Member Status Changes View
CREATE OR REPLACE VIEW member_status_changes AS
SELECT 
    m.id as member_id,
    m.first_name,
    m.last_name,
    m.status as current_status,
    m.date_joined,
    COUNT(CASE WHEN mh.history_type = 'status_change' THEN 1 END) as status_change_count,
    MAX(CASE WHEN mh.history_type = 'status_change' THEN mh.created_at END) as last_status_change
FROM member m
LEFT JOIN member_history mh ON m.id = mh.member_id
GROUP BY m.id, m.first_name, m.last_name, m.status, m.date_joined;

-- Baptism Statistics View
CREATE OR REPLACE VIEW baptism_statistics AS
SELECT 
    EXTRACT(YEAR FROM m.date_joined) as year,
    EXTRACT(MONTH FROM m.date_joined) as month,
    COUNT(*) as total_members,
    COUNT(CASE WHEN m.baptism_status = true THEN 1 END) as baptized_members,
    COUNT(CASE WHEN m.baptism_status = false THEN 1 END) as unbaptized_members
FROM member m
GROUP BY EXTRACT(YEAR FROM m.date_joined), EXTRACT(MONTH FROM m.date_joined)
ORDER BY year DESC, month DESC; 