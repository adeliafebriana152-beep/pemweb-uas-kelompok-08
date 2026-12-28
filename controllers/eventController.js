const STATUS = ['dibuka', 'ditutup', 'selesai'];
exports.getListEvent = (req,res) => {
const status = STATUS.includes(req.query.status)
        ? req.query.status
        : '';

    const q = typeof req.query.q === 'string'
        ? req.query.q.trim()
        : '';
    res.render('pages/event/index', {
        title:'Daftar Event',
        events: [],
        status,
        q,
        msg: ''
    });
};