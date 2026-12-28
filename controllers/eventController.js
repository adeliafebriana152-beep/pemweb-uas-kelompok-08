const STATUS = ['dibuka', 'ditutup', 'selesai'];
exports.getListEvent = (req,res,next) => {
const status = STATUS.includes(req.query.status)
        ? req.query.status
        : '';

    const q = typeof req.query.q === 'string'
        ? req.query.q.trim()
        : '';

    res.render('pages/event/index', {
        events: [],
        status,
        q,
        msg: ''
    });
};